// 无需额外软件。只取已发布的 MP4 和还原索引，音视频数据不再编码。
(() => {
  'use strict';
  function bytes(text) {
    const raw = atob(text);
    const out = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; ++i) out[i] = raw.charCodeAt(i);
    return out;
  }
  async function digest(blob) {
    const h = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
    return Array.from(new Uint8Array(h), b => b.toString(16).padStart(2, '0')).join('');
  }
  const titles = ['第二十八讲-我的存在就是你所赐与的', '第二十九讲-卷一总结-你造我们是为了你'];
  function validate(meta) {
    const title = titles.find(t => meta.filename === t + '（发布版）.mp4');
    if (meta.version !== 1 || !title ||
        !Number.isSafeInteger(meta.size) || meta.size <= 0 || meta.size > 400000000 ||
        !Array.isArray(meta.files) || meta.files.length !== 4 ||
        !Array.isArray(meta.ranges) || !meta.ranges.length ||
        !/^[0-9a-f]{64}$/.test(meta.sha256)) throw new Error('整片索引不完整，请重新下载。');
    meta.files.forEach((f, i) => {
      if (f.name !== title + '-第' + (i + 1) + '段.mp4' ||
          !Number.isSafeInteger(f.bytes) || f.bytes <= 0 || f.bytes > 105000000 ||
          !/^[0-9a-f]{64}$/.test(f.sha256)) throw new Error('分段索引不完整，请重新下载。');
    });
  }
  async function load(baseURL, options = {}) {
    const {signal, onProgress, verifyOutput = false} = options;
    const base = new URL(String(baseURL).replace(/\/?$/, '/'), globalThis.location?.href);
    let received = 0, total = 0, count = 0, index = 0;
    function notify(phase) {
      signal?.throwIfAborted();
      onProgress?.({phase, index, count, received, total});
    }
    async function request(name) {
      const response = await fetch(new URL(name, base), {credentials: 'omit', signal});
      if (!response.ok) throw new Error(name + ' 下载失败（HTTP ' + response.status + '），请稍后重试。');
      return response;
    }
    if (typeof DecompressionStream === 'undefined' || !globalThis.crypto?.subtle) {
      throw new Error('请下载此页面并用新版 Chrome、Edge 或 Safari 打开。');
    }
    notify('manifest');
    const encoded = await (await request('join.txt')).text();
    const manifest = new Blob([bytes(encoded)]).stream().pipeThrough(new DecompressionStream('gzip'));
    const meta = await new Response(manifest).json();
    validate(meta);
    count = meta.files.length;
    total = meta.files.reduce((sum, file) => sum + file.bytes, 0);
    const source = [new Blob([bytes(meta.extra)])];
    for (const f of meta.files) {
      ++index;
      notify('download');
      const res = await request(f.name);
      const before = received;
      const body = res.body.pipeThrough(new TransformStream({
        transform(chunk, output) {
          received += chunk.byteLength;
          if (received - before > f.bytes) throw new Error(f.name + ' 文件大小有误，请重试。');
          notify('download');
          output.enqueue(chunk);
        }
      }));
      const clip = await new Response(body).blob();
      notify('verify');
      if (clip.size !== f.bytes || await digest(clip) !== f.sha256) {
        throw new Error(f.name + ' 校验未通过，请稍后重试。');
      }
      source.push(clip);
    }
    notify('assemble');
    let length = 0;
    const pieces = meta.ranges.map(([i, start, end]) => {
      if (![i, start, end].every(Number.isSafeInteger) || !source[i] ||
          start < 0 || start >= end || end > source[i].size ||
          (length += end - start) > meta.size) throw new Error('还原索引超出分段范围。');
      return source[i].slice(start, end);
    });
    const blob = new Blob(pieces, {type: 'video/mp4'});
    if (blob.size !== meta.size || (verifyOutput && await digest(blob) !== meta.sha256)) {
      throw new Error('整片校验未通过，请重新下载。');
    }
    notify('ready');
    return {blob, filename: meta.filename, sha256: meta.sha256};
  }
  function link(result, anchor) {
    const url = URL.createObjectURL(result.blob);
    anchor.href = url;
    anchor.download = result.filename;
    return () => {
      if (anchor.href === url) anchor.removeAttribute('href');
      URL.revokeObjectURL(url);
    };
  }
  globalThis.VideoJoin = Object.freeze({load, link});
})();

/**
 * Xget - High-performance acceleration engine for developer resources
 * Copyright (C) Xi Xu
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 */

import { handleRequest } from './app/handle-request.js';

export { handleRequest } from './app/handle-request.js';

export default {
  /**
   * Main Worker entry point.
   * @param {Request} request
   * @param {Record<string, unknown>} env
   * @param {ExecutionContext} ctx
   */
  fetch(request, env, ctx) {
    const url = new URL(request.url);
    const prefix = '/gh/weiiiiiu/gulugulu-releases/releases/download/';
    const asset = /^v\d+\.\d+\.\d+(?:\+\d+)?\/gulugulu-(?:windows|macos(?:-arm64|-x64)?)-release\.zip$/;
    if (
      !['GET', 'HEAD'].includes(request.method) ||
      url.search ||
      !url.pathname.startsWith(prefix) ||
      !asset.test(url.pathname.slice(prefix.length))
    ) {
      return new Response('Not found', { status: 404 });
    }
    const headers = new Headers();
    const range = request.headers.get('Range');
    if (range) headers.set('Range', range);
    return handleRequest(new Request(url, { method: request.method, headers }), env, ctx);
  }
};

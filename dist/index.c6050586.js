// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (modules, entry, mainEntry, parcelRequireName, globalName) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        this
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      return res === false ? {} : newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });

      // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }
})({"lirs4":[function(require,module,exports) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SECURE = false;
var HMR_ENV_HASH = "d6ea1d42532a7575";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "8c14d2b8c6050586";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = "__parcel__error__overlay__";
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ ;
function getHostname() {
    return HMR_HOST || (location.protocol.indexOf("http") === 0 ? location.hostname : "localhost");
}
function getPort() {
    return HMR_PORT || location.port;
}
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if ((!parent || !parent.isParcelRequire) && typeof WebSocket !== "undefined") {
    var hostname = getHostname();
    var port = getPort();
    var protocol = HMR_SECURE || location.protocol == "https:" && ![
        "localhost",
        "127.0.0.1",
        "0.0.0.0"
    ].includes(hostname) ? "wss" : "ws";
    var ws;
    if (HMR_USE_SSE) ws = new EventSource("/__parcel_hmr");
    else try {
        ws = new WebSocket(protocol + "://" + hostname + (port ? ":" + port : "") + "/");
    } catch (err) {
        if (err.message) console.error(err.message);
        ws = {};
    }
    // Web extension context
    var extCtx = typeof browser === "undefined" ? typeof chrome === "undefined" ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes("test.js");
    }
    // $FlowFixMe
    ws.onmessage = async function(event /*: {data: string, ...} */ ) {
        checkedAssets = {} /*: {|[string]: boolean|} */ ;
        assetsToAccept = [];
        assetsToDispose = [];
        var data /*: HMRMessage */  = JSON.parse(event.data);
        if (data.type === "update") {
            // Remove error overlay if there is one
            if (typeof document !== "undefined") removeErrorOverlay();
            let assets = data.assets.filter((asset)=>asset.envHash === HMR_ENV_HASH);
            // Handle HMR Update
            let handled = assets.every((asset)=>{
                return asset.type === "css" || asset.type === "js" && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
            });
            if (handled) {
                console.clear();
                // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
                if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") window.dispatchEvent(new CustomEvent("parcelhmraccept"));
                await hmrApplyUpdates(assets);
                // Dispose all old assets.
                let processedAssets = {} /*: {|[string]: boolean|} */ ;
                for(let i = 0; i < assetsToDispose.length; i++){
                    let id = assetsToDispose[i][1];
                    if (!processedAssets[id]) {
                        hmrDispose(assetsToDispose[i][0], id);
                        processedAssets[id] = true;
                    }
                }
                // Run accept callbacks. This will also re-execute other disposed assets in topological order.
                processedAssets = {};
                for(let i = 0; i < assetsToAccept.length; i++){
                    let id = assetsToAccept[i][1];
                    if (!processedAssets[id]) {
                        hmrAccept(assetsToAccept[i][0], id);
                        processedAssets[id] = true;
                    }
                }
            } else fullReload();
        }
        if (data.type === "error") {
            // Log parcel errors to console
            for (let ansiDiagnostic of data.diagnostics.ansi){
                let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
                console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + "\n" + stack + "\n\n" + ansiDiagnostic.hints.join("\n"));
            }
            if (typeof document !== "undefined") {
                // Render the fancy html overlay
                removeErrorOverlay();
                var overlay = createErrorOverlay(data.diagnostics.html);
                // $FlowFixMe
                document.body.appendChild(overlay);
            }
        }
    };
    if (ws instanceof WebSocket) {
        ws.onerror = function(e) {
            if (e.message) console.error(e.message);
        };
        ws.onclose = function() {
            console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
        };
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, "") : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + "</div>").join("")}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ""}
      </div>
    `;
    }
    errorHTML += "</div>";
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if ("reload" in location) location.reload();
    else if (extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute("href");
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute("href", // $FlowFixMe
    href.split("?")[0] + "?" + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout) return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute("href");
            var hostname = getHostname();
            var servedFromHMRServer = hostname === "localhost" ? new RegExp("^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):" + getPort()).test(href) : href.indexOf(hostname + ":" + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === "js") {
        if (typeof document !== "undefined") {
            let script = document.createElement("script");
            script.src = asset.url + "?t=" + Date.now();
            if (asset.outputFormat === "esmodule") script.type = "module";
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === "function") {
            // Worker scripts
            if (asset.outputFormat === "esmodule") return import(asset.url + "?t=" + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + "?t=" + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != "undefined" && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === "css") reloadCSS();
    else if (asset.type === "js") {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        } else if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) return true;
        return hmrAcceptCheck(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return true;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (!cached || cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) cached.hot._acceptCallbacks.forEach(function(cb) {
        var assetsToAlsoAccept = cb(function() {
            return getParents(module.bundle.root, id);
        });
        if (assetsToAlsoAccept && assetsToAccept.length) {
            assetsToAlsoAccept.forEach(function(a) {
                hmrDispose(a[0], a[1]);
            });
            // $FlowFixMe[method-unbinding]
            assetsToAccept.push.apply(assetsToAccept, assetsToAlsoAccept);
        }
    });
}

},{}],"4DYW2":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// add keyup and KeyDown listeners
parcelHelpers.export(exports, "setupGame", ()=>setupGame);
parcelHelpers.export(exports, "store", ()=>store);
parcelHelpers.export(exports, "router", ()=>router);
var _router = require("./framework/router");
var _routerDefault = parcelHelpers.interopDefault(_router);
var _store = require("./framework/store");
var _storeDefault = parcelHelpers.interopDefault(_store);
var _router1 = require("./router");
var _routerDefault1 = parcelHelpers.interopDefault(_router1);
var _index = require("./store/index");
var _indexDefault = parcelHelpers.interopDefault(_index);
var _websocket = require("./websocket");
var _reactive = require("./framework/reactive");
/*
this is the entry point of the application
it creates the store and router and starts the game loop
storeObj is the store object that contains the initial state and mutations
routes is the routes object that contains the routes and their components
listeners are added to the document to listen for keyup and keydown events
the game loop is started with requestAnimationFrame
websocket is imported to send messages to the server
*/ const store = (0, _storeDefault.default)((0, _indexDefault.default));
const router = (0, _routerDefault.default)((0, _routerDefault1.default));
let gameStarted = false;
function setupGame() {
    let throttleKeyDown = throttle((e)=>{
        store.dispatch("registerKeyDown", e.code);
    });
    document.addEventListener("keyup", (e)=>{
        store.dispatch("registerKeyUp", e.code);
    });
    document.addEventListener("keydown", (e)=>{
        if (e.code == "Space") throttleKeyDown(e);
        else store.dispatch("registerKeyDown", e.code);
    });
    if (!gameStarted) {
        gameStarted = true;
        animate();
    }
}
// main game loop
let lastUpdate;
function animate(timestamp) {
    let delta = lastUpdate ? (timestamp - lastUpdate) / 10 : 0; //approx 1.6 from 16 ms
    let movement = store.state.movement;
    let currentPlayerName = store.state.currentPlayerName;
    // sends all 4 movements
    if (movement.move) (0, _websocket.SendWsMessage)("PLAYER_MOVE", currentPlayerName, movement.move, delta);
    else if (movement.stop) {
        (0, _websocket.SendWsMessage)("PLAYER_MOVE", currentPlayerName, movement.stop);
        //send movement stop only once, so clear the variable after sending
        store.dispatch("clearStopMovement");
    }
    if (movement.bomb) {
        (0, _websocket.SendWsMessage)("PLAYER_DROPPED_BOMB", currentPlayerName);
        store.dispatch("clearBombDrop");
    }
    lastUpdate = timestamp;
    requestAnimationFrame(animate);
}
function throttle(cb, delay = 250) {
    let shouldWait = false;
    return (...args)=>{
        if (shouldWait) return;
        cb(...args);
        shouldWait = true;
        setTimeout(()=>{
            shouldWait = false;
        }, delay);
    };
}

},{"./framework/router":"l7KdR","./framework/store":"2sVLI","./router":"jeZlt","./store/index":"4FGYI","./websocket":"52cpc","./framework/reactive":"csERT","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"l7KdR":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "default", ()=>createRouter);
var _diff = require("./vDom/diff");
var _diffDefault = parcelHelpers.interopDefault(_diff);
var _render = require("./vDom/render");
var _renderDefault = parcelHelpers.interopDefault(_render);
var _mount = require("./vDom/mount");
var _mountDefault = parcelHelpers.interopDefault(_mount);
var _reactive = require("./reactive");
class Router {
    #routerMap = [];
    #defaultRoute = {};
    currentRoute = {};
    $rootElem;
    $app;
    vApp;
    constructor(routes){
        // import all defined routes add to router
        this.registerRoutes(routes);
        // set default route as the first in list
        this.#defaultRoute = this.#routerMap[0];
        // add listener for router
        window.onhashchange = this.updateView.bind(this);
    }
    updateDom() {
        if (!this.vApp) {
            this.updateView();
            return;
        }
        console.log("Updating DOM with route", this.currentRoute);
        const view = this.currentRoute.component();
        const vNewApp = view;
        const patch = (0, _diffDefault.default)(this.vApp, vNewApp);
        this.$rootElem = patch(this.$rootElem);
        // trigger noMounted hook
        view?.onMounted?.call(null, (0, _render.refs));
        (0, _render.onMountedStack).forEach((fn)=>fn.call(null, (0, _render.refs)));
        (0, _render.onMountedStack).length = 0;
        this.vApp = vNewApp;
    }
    updateView() {
        // get route name from address bar
        var routeName = location.hash.replace("#", "");
        let _res = this.matchRoutes(routeName);
        if (!this.vApp) {
            const view = this.currentRoute.component();
            view?.created?.getPlayerCount();
            this.vApp = view;
            this.$app = (0, _renderDefault.default)(this.vApp);
            this.$rootElem = (0, _mountDefault.default)(this.$app, document.getElementById("root"));
            // trigger noMounted hook
            view?.onMounted?.call(null, (0, _render.refs));
            (0, _render.onMountedStack).forEach((fn)=>fn.call(null, (0, _render.refs)));
            (0, _render.onMountedStack).length = 0; //clear
        } else this.updateDom();
    }
    // based on provided url path -> find match return it || return default
    matchRoutes(routeName) {
        const matches = [];
        // check each registered route against provided
        this.#routerMap.forEach((r)=>{
            let match = routeName.match(r.path);
            if (match) {
                const params = match.slice(2); //access provided params
                // assign params to keys
                var finalParams = {};
                r.keys.forEach((k, i)=>{
                    finalParams[k] = params[i];
                });
                // set match as current route
                this.currentRoute = {
                    ...r,
                    params: finalParams
                };
                matches.push({
                    ...r,
                    params: finalParams
                });
                return;
            }
        });
        // in case of no match found set default view as current
        if (!matches[0]) {
            this.currentRoute = this.#defaultRoute;
            // replace url with appropriate path name
            window.history.pushState("", "", this.#defaultRoute.name);
        }
    }
    registerRoutes(routes) {
        routes.forEach((route)=>{
            let newRoute = new Route(route);
            this.#routerMap.push(newRoute);
        });
    }
}
// route consists of -> name -> same as user defined path
//                   -> path -> regex for matching path
//                   -> keys -> [] of all prop names
//                   -> props -> {} of key name and prop from url
//                   -> compnent -> to be rendered
class Route {
    constructor(route){
        var pathCompiled = this.compilePath(route.path);
        this.name = route.path;
        this.path = pathCompiled.regex; //holds regex expression for path
        this.keys = pathCompiled.keys;
        this.component = route.component;
    }
    compilePath(path) {
        const keys = [];
        path = path.replace(/:(\w+)/g, (_, key)=>{
            keys.push(key);
            return "([^\\/]+)";
        });
        const source = `^(${path})$`;
        const regex = new RegExp(source, "i");
        return {
            regex,
            keys
        };
    }
}
function createRouter(routes) {
    let router = new Router(routes);
    // start listening for changes
    (0, _reactive.watchEffect)(()=>{
        router.updateDom();
    });
    return router;
}

},{"./vDom/diff":"8HSS9","./vDom/render":"4xuLD","./vDom/mount":"a40ue","./reactive":"csERT","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"8HSS9":[function(require,module,exports) {
/* -------------------------------------------------------------------------- */ /*                                    diff                                    */ /* -------------------------------------------------------------------------- */ // calculate the differences between two virtual trees
// return a patch fn that takes the real DOM and perform appropriate ops to patch it up
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _render = require("./render");
var _renderDefault = parcelHelpers.interopDefault(_render);
const zip = (xs, ys)=>{
    const zipped = [];
    for(let i = 0; i < Math.min(xs.length, ys.length); i++)zipped.push([
        xs[i],
        ys[i]
    ]);
    return zipped;
};
const diffAttrs = (oldAttrs, newAttrs)=>{
    const patches = []; //store all patches
    //remove attrs if not present any more
    for (const [k, v] of Object.entries(oldAttrs)){
        // remove old listeners because the attributes are not changing
        if (/^on[A-Z]/.test(k)) {
            patches.push(($node)=>{
                $node.removeEventListener(k.slice(2).toLowerCase(), v);
                return $node;
            });
            continue;
        }
        if (!(k in newAttrs)) patches.push(($node)=>{
            $node.removeAttribute(k);
            return $node;
        });
    }
    // setting new Attrs
    for (const [k, v] of Object.entries(newAttrs))patches.push(($node)=>{
        if (/^on[A-Z]/.test(k)) //add new listeners
        $node.addEventListener(k.slice(2).toLowerCase(), v);
        else if (k == "checked") //add checked attribute
        $node.checked = v;
        else if (k == "ref") {
            $node.setAttribute(k, v);
            (0, _render.refs)[v] = $node;
        } else $node.setAttribute(k, v);
        return $node;
    });
    return ($node)=>{
        for (const patch of patches)patch($node);
        return $node;
    };
};
const diffChildren = (oldVChildren, newVChildren)=>{
    const childPatches = [];
    // recursevly call diff for children to get all patches
    oldVChildren.forEach((oldVChild, i)=>{
        childPatches.push(diff(oldVChild, newVChildren[i]));
    });
    const additionalPatches = [];
    // take the (additional children) from new tree elem
    // append children
    for (const additionalVChild of newVChildren.slice(oldVChildren.length))additionalPatches.push(($node)=>{
        $node.appendChild((0, _renderDefault.default)(additionalVChild));
        return $node;
    });
    return ($parent)=>{
        // since childPatches are expecting the $child, not $parent,
        // we cannot just loop through them and call patch($parent)
        for (const [patch, $child] of zip(childPatches, $parent.childNodes))patch($child);
        for (const patch of additionalPatches)patch($parent);
        return $parent;
    };
};
const diff = (oldVTree, newVTree)=>{
    // CASE : newVTree is undefined
    //  simply remove the $node passing into the patch
    if (!newVTree) return ($node)=>{
        $node.remove();
        // the patch should return the new root node.
        // since there is none in this case,
        // we will just return undefined.
        return undefined;
    };
    // in case of component, unwrap the template as newVtree
    if (newVTree.template) {
        // save component onMounted function
        if (newVTree.onMounted) (0, _render.onMountedStack).push(newVTree.onMounted);
        newVTree = newVTree.template;
    }
    if (oldVTree.template) oldVTree = oldVTree.template;
    // CASE: They are both TextNode (string)
    // CASE : One of the tree is TextNode, the other one is ElementNode
    if (typeof oldVTree === "string" || typeof newVTree === "string") {
        // If they are not the same, replace $node with render(newVTree).
        if (oldVTree !== newVTree) // could be 2 cases:
        // 1. both trees are string and they have different values
        // 2. one of the trees is text node and
        //    the other one is elem node
        // Either case, we will just render(newVTree)!
        return ($node)=>{
            const $newNode = (0, _renderDefault.default)(newVTree);
            $node.replaceWith($newNode);
            return $newNode;
        };
        else // If they are the same string, then do nothing.
        return ($node)=>$node;
    }
    // CASE : oldVTree.tag !== newVTree.tag
    // assume that in this case, the old and new trees are totally different.
    //  instead of trying to find the differences between two trees,
    //  just replace the $node with render(newVTree)
    if (oldVTree.type !== newVTree.type) return ($node)=>{
        const $newNode = (0, _renderDefault.default)(newVTree);
        $node.replaceWith($newNode);
        return $newNode;
    };
    //  Now oldVTree and newVTree are both virtual elements.
    //  They have the same tagName
    //  They might have different attrs and children
    //  patch attributes and children
    const patchAttrs = diffAttrs(oldVTree.props, newVTree.props);
    const patchChildren = diffChildren(oldVTree.children, newVTree.children);
    return ($node)=>{
        patchAttrs($node);
        patchChildren($node);
        return $node;
    };
};
exports.default = diff;

},{"./render":"4xuLD","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"4xuLD":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "refs", ()=>refs);
parcelHelpers.export(exports, "onMountedStack", ()=>onMountedStack);
const refs = new Object();
const onMountedStack = new Array();
function renderElem(node) {
    if (typeof node === "string") return document.createTextNode(node);
    const $el = document.createElement(node.type);
    for(const key in node.props){
        if (/^on[A-Z]/.test(key)) $el.addEventListener(key.slice(2).toLowerCase(), node.props[key]);
        else if (key === "checked") $el.checked = node.props[key];
        else $el.setAttribute(key, node.props[key]);
    }
    // append all children)
    // console.log("Node", node);
    for (const child of node.children)$el.appendChild(render(child));
    if (node.props.ref !== undefined) refs[node.props.ref] = $el;
    return $el;
}
const render = (vNode)=>{
    //console.log(vNode)
    // return text node if element is just a string
    if (typeof vNode === "string") return document.createTextNode(vNode);
    // on initial render vNode can have template and onmounted properties
    if (vNode?.template) {
        if (vNode?.onMounted) onMountedStack.push(vNode.onMounted);
        return renderElem(vNode.template);
    } else // console.log("vNode", vNode);
    return renderElem(vNode);
};
exports.default = render;

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"gkKU3":[function(require,module,exports) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, "__esModule", {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === "default" || key === "__esModule" || Object.prototype.hasOwnProperty.call(dest, key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}],"a40ue":[function(require,module,exports) {
// mounting elements on real DOM
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
exports.default = ($node, $target)=>{
    $target.innerHTML = "";
    $target.appendChild($node);
    return $node;
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"csERT":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "watchEffect", ()=>watchEffect);
parcelHelpers.export(exports, "Dep", ()=>Dep);
parcelHelpers.export(exports, "reactive", ()=>reactive);
let activeEffect;
// Adds tracking functionality to object properties
function reactive(obj) {
    Object.keys(obj).forEach((key)=>{
        let dep = new Dep();
        let objValue = obj[key];
        Object.defineProperty(obj, key, {
            get () {
                dep.depend();
                return objValue;
            },
            set (newValue) {
                objValue = newValue;
                dep.notify();
            }
        });
    });
    return obj;
}
class Dep {
    // Initialize the value of the reactive dependency
    constructor(){
        this.subscribers = new Set();
    }
    // Subscribe a new function as observer to the dependency
    depend() {
        if (activeEffect) this.subscribers.add(activeEffect);
    }
    // Notify subscribers of a value change
    notify() {
        this.subscribers.forEach((subscriber)=>subscriber());
    }
}
function watchEffect(fn, val) {
    activeEffect = fn;
    fn();
// activeEffect = null;
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"2sVLI":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "default", ()=>createStore);
var _reactive = require("./reactive");
class Store {
    constructor({ state, mutations, actions }){
        this.state = (0, _reactive.reactive)(state);
        this.mutations = mutations;
        this.actions = actions;
    }
    commit(handler, payload) {
        this.mutations[handler](this.state, payload);
    }
    dispatch(handler, payload) {
        // bind "this" value to commit function because value of "this" depends where function is called
        return Promise.resolve(this.actions[handler]({
            state: this.state,
            commit: this.commit.bind(this)
        }, payload));
    }
}
function createStore(store) {
    return new Store(store);
}

},{"./reactive":"csERT","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"jeZlt":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _queue = require("../views/Queue");
var _home = require("../views/Home");
var _game = require("../views/Game");
exports.default = [
    {
        path: "/",
        component: (0, _home.HomeView)
    },
    {
        path: "/queue",
        component: (0, _queue.QueueView)
    },
    {
        path: "/game",
        component: (0, _game.GameView)
    }
];

},{"../views/Queue":"8prM0","../views/Home":"r8yuR","../views/Game":"6V2VC","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"8prM0":[function(require,module,exports) {
/* @jsx jsx */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "QueueView", ()=>QueueView);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
var _app = require("../app");
var _chatRoom = require("../components/ChatRoom");
var _websocket = require("../websocket");
var _lobbyPlayers = require("../components/LobbyPlayers");
var _index = require("../store/index");
function startGame() {
    (0, _websocket.ws).send(JSON.stringify({
        type: "START_GAME"
    }));
}
function QueueView() {
    let timer = (0, _app.store).state.timer;
    if (!(0, _websocket.ws)) {
        window.location.href = window.location.origin + "/";
        return;
    }
    return (0, _jsxDefault.default)("div", {
        id: "lobby-layout"
    }, (0, _jsxDefault.default)("h2", {
        id: "queueMessage"
    }, timer ? `Game will start in ${String(timer)}` : "Waiting players to start game"), (0, _jsxDefault.default)((0, _lobbyPlayers.LobbyPlayers), null), (0, _jsxDefault.default)((0, _chatRoom.ChatRoom), null));
}

},{"../framework/vDom/jsx":"jS0w6","../app":"4DYW2","../components/ChatRoom":"5D6xW","../websocket":"52cpc","../components/LobbyPlayers":"1eas1","../store/index":"4FGYI","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"jS0w6":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "default", ()=>jsx);
function jsx(type, props, ...children) {
    if (!props) props = {};
    if (!children) children = [];
    children = [].concat.apply([], children.filter((child)=>child));
    if (typeof type === "function") return {
        ...type(props)
    };
    else return {
        type,
        props,
        children
    };
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"5D6xW":[function(require,module,exports) {
/* @jsx jsx */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "ChatRoom", ()=>ChatRoom);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
var _app = require("../app");
var _websocket = require("../websocket");
function focus() {
    (0, _app.store).commit("updateFocusOnChat", true);
}
function blur() {
    (0, _app.store).commit("updateFocusOnChat", false);
}
function sendMessage(e) {
    e.preventDefault();
    const formInput = e.target.elements.message;
    const msg = {
        type: "TEXT_MESSAGE",
        creator: (0, _app.store).state.currentPlayerName,
        body: formInput.value
    };
    (0, _websocket.ws).send(JSON.stringify(msg));
    formInput.value = "";
    formInput.blur();
}
function ChatRoom() {
    const messages = (0, _app.store).state.messages;
    const lobbyPlayersNames = (0, _app.store).state.lobbyPlayersNames;
    return (0, _jsxDefault.default)("div", {
        id: "chatroom"
    }, (0, _jsxDefault.default)("header", null, (0, _jsxDefault.default)("h3", {
        id: "chat-header"
    }, "CHAT")), (0, _jsxDefault.default)("ul", {
        id: "chat"
    }, messages.map((message)=>{
        let index = lobbyPlayersNames.findIndex((name)=>name === message.creator);
        return (0, _jsxDefault.default)("li", null, (0, _jsxDefault.default)("p", {
            class: `chat-username player-name monster-${index}__color`
        }, message.creator), (0, _jsxDefault.default)("p", null, message.body));
    })), (0, _jsxDefault.default)("form", {
        id: "send-message",
        onSubmit: sendMessage
    }, (0, _jsxDefault.default)("input", {
        type: "text",
        name: "message",
        placeholder: "Send message",
        onFocus: focus,
        onBlur: blur
    }), (0, _jsxDefault.default)("button", null, ">") // You can use jsx('button', { type: 'submit' }, '>') if needed
    ));
}

},{"../framework/vDom/jsx":"jS0w6","../app":"4DYW2","../websocket":"52cpc","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"52cpc":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "ws", ()=>ws);
parcelHelpers.export(exports, "defineWebSocket", ()=>defineWebSocket);
parcelHelpers.export(exports, "SendWsMessage", ()=>SendWsMessage);
var _app = require("./app");
let ws;
function defineWebSocket(name) {
    ws = new WebSocket(`ws://localhost:8080/ws?username=${name}`);
    ws.onopen = ()=>{
        console.log("Connection initiated");
    };
    ws.onclose = (e)=>{
        console.log("Connection closed");
        if (e.code == 1008) // 1008 is policy violation
        alert(e.reason);
    };
    ws.onmessage = (e)=>{
        const data = JSON.parse(e.data);
        switch(data["type"]){
            case "INIT_GAME":
                (0, _app.store).commit("updateLobbyPlayersNames", data["player_names"]);
                (0, _app.store).commit("updateMap", data.gameState.map);
                (0, _app.store).commit("updatePlayers", data.gameState.players);
                (0, _app.store).commit("updateTimer", data.timer.duration);
                window.location.href = window.location.origin + "/#/game";
                break;
            case "START_GAME":
                (0, _app.store).commit("updateTimer", 0);
                (0, _app.setupGame)();
                break;
            // queue cases
            case "USER_LEFT":
                (0, _app.store).commit("updateLobbyPlayersNames", data["player_names"]);
                break;
            case "JOIN_QUEUE":
                (0, _app.store).commit("updateLobbyPlayersNames", data["player_names"]);
                (0, _app.store).commit("updateTimer", data.timer.duration);
                window.location.href = window.location.origin + "/#/queue";
                break;
            case "JOIN_SPECTATOR":
                (0, _app.store).commit("updatePlayers", data.gameState.players);
                (0, _app.store).commit("updateMap", data.gameState.map);
                (0, _app.store).commit("updateTimer", data.timer.duration);
                // console.log("Game is already in action. And you are ", data.body, "in list");
                window.location.href = window.location.origin + "/#/game";
                break;
            // game  stuff
            case "PLAYER_MOVE":
                if (data.body === "PICKED_UP_POWERUP") (0, _app.store).commit("updatePowerUps", data.gameState["power_ups"]);
                (0, _app.store).commit("updatePlayers", data.gameState.players);
                break;
            case "TEXT_MESSAGE":
                (0, _app.store).dispatch("addNewMessage", data);
                break;
            case "MAP_UPDATE":
                (0, _app.store).commit("updateMap", data.gameState.map);
                (0, _app.store).commit("updatePowerUps", data.gameState["power_ups"]);
                break;
            case "PLAYER_DROPPED_BOMB":
            case "BOMB_EXPLODED":
            case "EXPLOSION_COMPLETED":
            case "PLAYER_LEFT":
            case "PLAYER_REBORN":
                (0, _app.store).commit("updatePlayers", data.gameState.players);
                break;
            case "FINISH":
                (0, _app.store).commit("updateMap", data.gameState.map);
                (0, _app.store).commit("updateWinner", data.body);
                break;
            case "CLEAR_GAME":
                (0, _app.store).commit("updateWinner", "");
                (0, _app.store).commit("updateMap", data.gameState.map);
                var isPlayer = data.gameState.players.some((player)=>player.name == (0, _app.store).state.currentPlayerName);
                if (isPlayer) window.location.href = window.location.origin + "/";
                else window.location.href = window.location.origin + "/#/queue";
                break;
            case "TIMER":
                if (data.timer.expired) (0, _app.store).commit("updateTimer", 0);
                else (0, _app.store).commit("updateTimer", data.timer.duration);
                break;
        }
    };
}
function SendWsMessage(type, creator, body, delta) {
    ws.send(JSON.stringify({
        type: type,
        creator: creator,
        body: body,
        delta: delta
    }));
}

},{"./app":"4DYW2","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"1eas1":[function(require,module,exports) {
/* @jsx jsx */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "LobbyPlayers", ()=>LobbyPlayers);
var _app = require("../app");
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
function leaveLobby() {
    window.location.href = window.location.origin + "/";
}
function LobbyPlayers() {
    const lobbyPlayersNames = (0, _app.store).state.lobbyPlayersNames;
    return (0, _jsxDefault.default)("div", {
        id: "lobby-players"
    }, (0, _jsxDefault.default)("h3", null, "Players"), (0, _jsxDefault.default)("ul", {
        id: "lobby-players_list"
    }, lobbyPlayersNames.map((playerName, i)=>(0, _jsxDefault.default)("li", null, (0, _jsxDefault.default)("div", {
            class: "player-monster",
            id: `monster-${i}`
        }), (0, _jsxDefault.default)("p", {
            class: `player-name monster-${i}__color`
        }, playerName)))), (0, _jsxDefault.default)("button", {
        class: "btn",
        onClick: leaveLobby
    }, "Quit"));
}

},{"../app":"4DYW2","../framework/vDom/jsx":"jS0w6","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"4FGYI":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
var _inputs = require("./inputs");
var _inputsDefault = parcelHelpers.interopDefault(_inputs);
var _game = require("./game");
var _gameDefault = parcelHelpers.interopDefault(_game);
exports.default = {
    state: {
        userQueueCount: 0,
        messages: [],
        lobbyPlayersNames: [],
        timer: 0,
        currentPlayerName: "",
        ...(0, _inputsDefault.default).state,
        ...(0, _gameDefault.default).state
    },
    mutations: {
        updateUserQueueCount (state, count) {
            state.userQueueCount = count;
        },
        updateMessages (state, messages) {
            state.messages = messages;
        },
        changePlayerName (state, name) {
            state.currentPlayerName = name;
        },
        updateLobbyPlayersNames (state, lobbyPlayerNames) {
            state.lobbyPlayersNames = lobbyPlayerNames;
        },
        updateTimer (state, timer) {
            state.timer = timer;
        },
        updateGameTimer (state, timer) {
            state.gameTimerActive = timer;
        },
        ...(0, _inputsDefault.default).mutations,
        ...(0, _gameDefault.default).mutations
    },
    actions: {
        addNewMessage ({ state, commit }, message) {
            const messages = state.messages;
            messages.push(message);
            commit("updateMessages", messages);
        },
        savePlayerName ({ state, commit }, newName) {
            let name = state.currentPlayerName;
            name = newName;
            commit("changePlayerName", name);
        },
        initializeGameTimer ({ commit }) {
            commit("updateGameTimer", true);
            commit("updateTimer", 10);
        },
        ...(0, _inputsDefault.default).actions,
        ...(0, _gameDefault.default).actions
    }
};

},{"./inputs":"72yHU","./game":"5nfTw","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"72yHU":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
exports.default = {
    state: {
        inputs: {},
        movement: {
            move: "",
            stop: "",
            bomb: ""
        },
        focusOnChat: false
    },
    mutations: {
        updateInputs (state, inputs) {
            state.inputs = inputs;
        },
        updateMovement (state, movement) {
            state.movement = movement;
        },
        updateFocusOnChat (state, focusOnChat) {
            state.focusOnChat = focusOnChat;
        }
    },
    actions: {
        registerKeyUp ({ state, commit }, key) {
            let inputs = state.inputs;
            inputs[key] = false;
            let movement = state.movement;
            if (key == "ArrowLeft") {
                if (movement.move == "LEFT") {
                    movement.move = "";
                    movement.stop = "LEFT-STOP";
                }
            } else if (key == "ArrowDown") {
                if (movement.move == "DOWN") {
                    movement.move = "";
                    movement.stop = "DOWN-STOP";
                }
            } else if (key == "ArrowRight") {
                if (movement.move == "RIGHT") {
                    movement.move = "";
                    movement.stop = "RIGHT-STOP";
                }
            } else if (key == "ArrowUp") {
                if (movement.move == "UP") {
                    movement.move = "";
                    movement.stop = "UP-STOP";
                }
            } else if (key == "Space") movement.bomb = "";
            commit("updateInputs", inputs);
            commit("updateMovement", movement);
        },
        registerKeyDown ({ state, commit }, key) {
            let inputs = state.inputs;
            inputs[key] = true;
            let movement = state.movement;
            if (key == "ArrowLeft") {
                movement.stop = "";
                movement.move = "LEFT";
            } else if (key == "ArrowDown") {
                movement.stop = "";
                movement.move = "DOWN";
            } else if (key == "ArrowRight") {
                movement.stop = "";
                movement.move = "RIGHT";
            } else if (key == "ArrowUp") {
                movement.stop = "";
                movement.move = "UP";
            } else if (key == "Space" && !state.focusOnChat) movement.bomb = "REGISTER";
            commit("updateInputs", inputs);
            commit("updateMovement", movement);
        },
        clearStopMovement ({ state, commit }) {
            let movement = state.movement;
            movement.stop = "";
            commit("updateMovement", movement);
        },
        clearBombDrop ({ state, commit }) {
            let movement = state.movement;
            movement.bomb = "";
            commit("updateMovement", movement);
        }
    }
}; /* ------------------------- Input plan for movement ------------------------ */  // Input is registered inn {"Key":true}
 // set true when key down
 // set false when key up
 // If key down == one of the movements
 // let variable movement.move = movement name
 // on key up if on of the movements
 // check if last registered movement is the one that we want to stop
 // if yes
 //  let variable movement = ""
 // and set variable movement.stop = stop movement
 // why? if movement we want to stop != movement last registered,
 // the user pressed next movement before letting go of previos,
 // so stopping shouldn't be registerd in this case
 // On animation loop we check if movement has value
 // if has, send it
 // if not check if we have stop movement
 // if has send and clear the stop movement, so it gets sent only once

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"5nfTw":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
exports.default = {
    state: {
        players: [],
        map: [],
        powerUps: [],
        explosionTime: {},
        winner: ""
    },
    mutations: {
        updatePlayers (state, players) {
            state.players = players;
        },
        updateMap (state, map) {
            state.map = map;
        },
        updatePowerUps (state, powerUps) {
            state.powerUps = powerUps;
        },
        updateExplosionTime (state, explosionTime) {
            state.explosionTime = explosionTime;
        },
        updateWinner (state, winner) {
            state.winner = winner;
        }
    },
    actions: {
        addStartTime ({ state, commit }, { time, explosionId }) {
            let explosionTime = state.explosionTime;
            explosionTime[explosionId] = time;
            commit("updateExplosionTime", explosionTime);
        },
        removeStartTime ({ state, commit }, explosionId) {
            let explosionTime = state.explosionTime;
            delete explosionTime[explosionId];
            commit("updateExplosionTime", explosionTime);
        }
    }
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"r8yuR":[function(require,module,exports) {
/* @jsx jsx */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "HomeView", ()=>HomeView);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
var _app = require("../app");
var _websocket = require("../websocket");
var _overlay = require("../components/Overlay");
function createWebSocketConn(e) {
    e.preventDefault();
    const inputElem = e.target.elements["name"];
    if (inputElem.value === "") {
        console.log("Empty name");
        return;
    }
    (0, _websocket.defineWebSocket)(inputElem.value);
    (0, _app.store).dispatch("savePlayerName", inputElem.value);
}
function HomeView() {
    return (0, _jsxDefault.default)("div", {
        id: "home-layout"
    }, (0, _jsxDefault.default)("h1", null, "B O M B E R M A N"), (0, _jsxDefault.default)("form", {
        onSubmit: createWebSocketConn,
        id: "username-form"
    }, (0, _jsxDefault.default)("label", {
        htmlFor: "name"
    }, "Enter your nickname "), (0, _jsxDefault.default)("input", {
        type: "text",
        id: "name",
        required: true,
        maxLength: 9
    })));
}

},{"../framework/vDom/jsx":"jS0w6","../app":"4DYW2","../websocket":"52cpc","../components/Overlay":"bd2wz","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"bd2wz":[function(require,module,exports) {
/* @jsx jsx */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "Overlay", ()=>Overlay);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
function Overlay({ type, content }) {
    return (0, _jsxDefault.default)("div", {
        id: "overlay"
    }, (0, _jsxDefault.default)("div", {
        class: "overlay-content",
        id: type
    }, String(content)));
}

},{"../framework/vDom/jsx":"jS0w6","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"6V2VC":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "GameView", ()=>GameView);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
var _monsterSprite = require("../components/MonsterSprite");
var _explosionSprite = require("../components/ExplosionSprite");
var _bombSprite = require("../components/BombSprite");
var _gameMap = require("../components/GameMap");
var _app = require("../app");
var _powerUp = require("../components/PowerUp");
var _chatRoom = require("../components/ChatRoom");
var _gamePlayers = require("../components/gamePlayers/GamePlayers");
var _overlay = require("../components/Overlay");
var _websocket = require("../websocket");
function leaveGame() {
    window.location.href = window.location.origin + "/";
}
function GameView() {
    if (!(0, _websocket.ws)) {
        window.location.href = window.location.origin + "/";
        return null; // Return null or another suitable value here
    }
    let players = (0, _app.store).state.players;
    let powerUps = (0, _app.store).state.powerUps;
    const allExplosions = players.reduce((prev, current)=>{
        return prev.concat(current?.explosions);
    }, []);
    let allBombs = players.reduce((prev, current)=>{
        return prev.concat(current?.bombs);
    }, []);
    return (0, _jsxDefault.default)("div", {
        id: "game-layout"
    }, (0, _jsxDefault.default)("div", {
        id: "game-wrapper"
    }, (0, _jsxDefault.default)("div", {
        id: "game"
    }, (0, _jsxDefault.default)((0, _gameMap.GameMap), null), (0, _app.store).state.winner && (0, _jsxDefault.default)("h2", null, (0, _jsxDefault.default)((0, _overlay.Overlay), {
        type: "winner",
        content: `${(0, _app.store).state.winner} won!`
    })), (0, _app.store).state.timer && (0, _jsxDefault.default)("h2", null, (0, _jsxDefault.default)((0, _overlay.Overlay), {
        type: "timer",
        content: String((0, _app.store).state.timer)
    })), players.map((player, i)=>(0, _jsxDefault.default)((0, _monsterSprite.MonsterSprite), {
            player: player,
            id: i
        })), allExplosions.map((explosion, i)=>(0, _jsxDefault.default)((0, _explosionSprite.ExplosionSprite), {
            explosion: explosion
        })), allBombs.map((bomb, i)=>(0, _jsxDefault.default)((0, _bombSprite.BombSprite), {
            bomb: bomb,
            id: i
        })), powerUps.map((powerUp, i)=>(0, _jsxDefault.default)((0, _powerUp.PowerUp), {
            powerUp: powerUp,
            id: i
        }))), // Position element relative to the game-wrapper
    (0, _jsxDefault.default)("div", {
        class: "left-sidebar"
    }, (0, _jsxDefault.default)((0, _gamePlayers.GamePlayers), null), (0, _jsxDefault.default)("button", {
        id: "quit",
        class: "btn",
        onClick: leaveGame
    }, "Quit")), // Position element relative to the game-wrapper
    (0, _jsxDefault.default)((0, _chatRoom.ChatRoom), null)));
}

},{"../framework/vDom/jsx":"jS0w6","../components/MonsterSprite":"3M7Ek","../components/ExplosionSprite":"272vW","../components/BombSprite":"bTRJ6","../components/GameMap":"XndBe","../app":"4DYW2","../components/PowerUp":"cFzvu","../components/ChatRoom":"5D6xW","../components/gamePlayers/GamePlayers":"eMUvc","../components/Overlay":"bd2wz","../websocket":"52cpc","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"3M7Ek":[function(require,module,exports) {
/* @jsx jsx */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "MonsterSprite", ()=>MonsterSprite);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
var _render = require("../framework/vDom/render");
function updateMovement(player, id) {
    if (!(0, _render.refs)[`monster-${id}`]) return;
    (0, _render.refs)[`monster-${id}`].style.setProperty("--y-movement", player.y);
    (0, _render.refs)[`monster-${id}`].style.setProperty("--x-movement", player.x);
    updateAnimation(player, id);
}
function updateAnimation(player, id) {
    (0, _render.refs)[`monster-${id}`].classList.add(`monster-${player.movement}`);
    if (player.invincible) (0, _render.refs)[`monster-${id}`].classList.add(`invincible`);
}
function MonsterSprite({ player, id }) {
    let ref = `monster-${id}`;
    return {
        template: (0, _jsxDefault.default)("div", {
            ref: ref,
            class: "monster",
            id: ref
        }),
        onMounted: ()=>{
            updateMovement(player, id);
        }
    };
}

},{"../framework/vDom/jsx":"jS0w6","../framework/vDom/render":"4xuLD","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"272vW":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "ExplosionSprite", ()=>ExplosionSprite);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
var _fireSprite = require("./FireSprite");
function ExplosionSprite({ explosion }) {
    let ref = explosion.id;
    return {
        template: (0, _jsxDefault.default)("div", {
            ref: ref,
            class: "explosion"
        }, explosion.fires.map((fire, id)=>(0, _jsxDefault.default)((0, _fireSprite.FireSprite), {
                fire: fire,
                id: id,
                parent: ref
            })))
    };
}

},{"../framework/vDom/jsx":"jS0w6","./FireSprite":"gzYmc","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"gzYmc":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "FireSprite", ()=>FireSprite);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
var _render = require("../framework/vDom/render");
var _app = require("../app");
function updateFire(fire, ref, explosionId) {
    if (!(0, _render.refs)[ref]) return;
    // set position on screen
    (0, _render.refs)[ref].style.setProperty("--y", fire.y);
    (0, _render.refs)[ref].style.setProperty("--x", fire.x);
    // configure class list
    (0, _render.refs)[ref].classList.remove(...(0, _render.refs)[ref].classList);
    const fireClass = `fire-${fire.type}`;
    (0, _render.refs)[ref].classList.add(fireClass);
    // set animation start time
    // if time already saved, then use that
    let startTime = (0, _app.store).state.explosionTime[explosionId];
    if (!startTime) {
        let time = (0, _render.refs)[ref].getAnimations()[0].timeline.currentTime;
        (0, _app.store).dispatch("addStartTime", {
            time,
            explosionId
        });
        setTimeout(()=>{
            (0, _app.store).dispatch("removeStartTime", explosionId);
        }, 900);
    } else (0, _render.refs)[ref].getAnimations()[0].startTime = startTime;
}
function FireSprite({ fire, id, parent }) {
    let ref = `${parent}-${id}`;
    return {
        template: (0, _jsxDefault.default)("div", {
            ref: ref
        }),
        onMounted: ()=>{
            updateFire(fire, ref, parent);
        }
    };
}

},{"../framework/vDom/jsx":"jS0w6","../framework/vDom/render":"4xuLD","../app":"4DYW2","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"bTRJ6":[function(require,module,exports) {
/* @jsx jsx */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "BombSprite", ()=>BombSprite);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
function BombSprite({ bomb, id }) {
    return {
        template: (0, _jsxDefault.default)("div", {
            ref: `bomb-${id}`,
            class: "bomb"
        }),
        onMounted: (refs)=>{
            refs[`bomb-${id}`].style.setProperty("--x-pos", bomb.x);
            refs[`bomb-${id}`].style.setProperty("--y-pos", bomb.y);
        }
    };
}

},{"../framework/vDom/jsx":"jS0w6","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"XndBe":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "GameMap", ()=>GameMap);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
var _app = require("../app");
function GameMap() {
    let map_data = (0, _app.store).state.map;
    return {
        template: (0, _jsxDefault.default)("div", {
            id: "gamemap"
        }, map_data.map((tile, index)=>{
            switch(tile){
                case 2:
                    return (0, _jsxDefault.default)("div", {
                        key: index,
                        class: "wall_block"
                    });
                case 1:
                    return (0, _jsxDefault.default)("div", {
                        key: index,
                        class: "breakable_block"
                    });
                default:
                    return (0, _jsxDefault.default)("div", {
                        key: index,
                        class: "floor_block"
                    });
            }
        }))
    };
}

},{"../framework/vDom/jsx":"jS0w6","../app":"4DYW2","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"cFzvu":[function(require,module,exports) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "PowerUp", ()=>PowerUp);
var _jsx = require("../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
var _render = require("../framework/vDom/render");
function PowerUp({ powerUp, id }) {
    let ref = `powerup-${powerUp.type}-${id}`;
    let className = `powerup ${powerUp.type}`;
    return {
        template: (0, _jsxDefault.default)("div", {
            class: className,
            ref: ref
        }),
        onMounted: (refs)=>{
            refs[ref].style.setProperty("--x-pos", `${powerUp.x}px`);
            refs[ref].style.setProperty("--y-pos", `${powerUp.y}px`);
        }
    };
}

},{"../framework/vDom/jsx":"jS0w6","../framework/vDom/render":"4xuLD","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"eMUvc":[function(require,module,exports) {
/* @jsx jsx */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "GamePlayers", ()=>GamePlayers);
var _jsx = require("../../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
var _app = require("../../app");
var _playerCard = require("./PlayerCard");
function GamePlayers() {
    const players = (0, _app.store).state.players;
    const placeholderPlayers = [];
    if (players.length < 4) {
        let playersToAdd = 4 - players.length;
        for(let i = 0; i < playersToAdd; i++)placeholderPlayers.push((0, _jsxDefault.default)((0, _playerCard.PlayerCard)));
    }
    return {
        template: (0, _jsxDefault.default)("div", {
            class: "players"
        }, players.map((player, i)=>(0, _jsxDefault.default)((0, _playerCard.PlayerCard), {
                player: player,
                id: i
            })), placeholderPlayers)
    };
}

},{"../../framework/vDom/jsx":"jS0w6","../../app":"4DYW2","./PlayerCard":"dcdkd","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}],"dcdkd":[function(require,module,exports) {
/* @jsx jsx */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "PlayerCard", ()=>PlayerCard);
var _jsx = require("../../framework/vDom/jsx");
var _jsxDefault = parcelHelpers.interopDefault(_jsx);
function createLivesHTML(player) {
    let lives = [];
    for(let i = 0; i < player.lives; i++)lives.push((0, _jsxDefault.default)("img", {
        src: "/heart.png"
    }));
    return lives;
}
function PlayerCard({ player, id }) {
    let placeholderPlayer = false;
    if (!player) {
        placeholderPlayer = true;
        player = {
            name: "Default",
            lives: 3,
            active_powerups: {
                speed: 0,
                flames: 0,
                bombs: 0
            }
        };
    }
    let lives = createLivesHTML(player);
    let playerDead = player.lives < 1 || player.movement === "died";
    return {
        template: (0, _jsxDefault.default)("div", {
            class: placeholderPlayer || playerDead ? "invincible" : ""
        }, (0, _jsxDefault.default)("p", {
            class: "player-name"
        }, player.name), (0, _jsxDefault.default)("div", {
            class: "player-status"
        }, (0, _jsxDefault.default)("div", {
            class: `player-monster${placeholderPlayer ? " monster-1" : ` monster-${id}`}`,
            id: `monster-${placeholderPlayer ? 1 : id}`
        }), !playerDead && (0, _jsxDefault.default)("div", {
            class: "lives"
        }, lives)), (0, _jsxDefault.default)("div", {
            class: "player-power_ups"
        }, (0, _jsxDefault.default)("div", null, (0, _jsxDefault.default)("img", {
            src: "/increase_speed.png"
        }), (0, _jsxDefault.default)("span", {
            class: "power-up__count",
            id: "increase-speed-count"
        }, String(player["active_powerups"].speed))), (0, _jsxDefault.default)("div", null, (0, _jsxDefault.default)("img", {
            src: "/increase_flames.png"
        }), (0, _jsxDefault.default)("span", {
            class: "power-up__count",
            id: "increase-flames-count"
        }, String(player["active_powerups"].flames))), (0, _jsxDefault.default)("div", null, (0, _jsxDefault.default)("img", {
            src: "/increase_bombs.png"
        }), (0, _jsxDefault.default)("span", {
            class: "power-up__count",
            id: "increase-bombs-count"
        }, String(player["active_powerups"].bombs)))))
    };
}

},{"../../framework/vDom/jsx":"jS0w6","@parcel/transformer-js/src/esmodule-helpers.js":"gkKU3"}]},["lirs4","4DYW2"], "4DYW2", "parcelRequiree395")

//# sourceMappingURL=index.c6050586.js.map

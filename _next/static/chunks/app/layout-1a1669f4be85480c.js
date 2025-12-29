(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [185], {
        666: function(e, t, n) {
            Promise.resolve().then(n.t.bind(n, 7960, 23)), Promise.resolve().then(n.bind(n, 4462)), Promise.resolve().then(n.bind(n, 4006)), Promise.resolve().then(n.t.bind(n, 8003, 23)), Promise.resolve().then(n.t.bind(n, 4742, 23))
        },
        4462: function(e, t, n) {
            "use strict";
            n.d(t, {
                CopyProtection: function() {
                    return o
                }
            });
            var r = n(2265);

            function o() {
                return (0, r.useEffect)(() => {
                    let e = e => (e.preventDefault(), !1),
                        t = e => {
                            let t = e.target;
                            return "INPUT" === t.tagName || "TEXTAREA" === t.tagName || (e.preventDefault(), !1)
                        },
                        n = e => (e.preventDefault(), !1),
                        r = e => (e.preventDefault(), !1),
                        o = e => {
                            if (e.ctrlKey && ["c", "x", "u", "s", "a"].includes(e.key.toLowerCase())) {
                                let t = e.target;
                                return "INPUT" === t.tagName || "TEXTAREA" === t.tagName || (e.preventDefault(), !1)
                            }
                            if (e.ctrlKey && e.shiftKey && "i" === e.key.toLowerCase() || e.ctrlKey && e.shiftKey && "j" === e.key.toLowerCase() || e.ctrlKey && e.shiftKey && "c" === e.key.toLowerCase()) return e.preventDefault(), !1
                        },
                        a = e => (e.preventDefault(), !1);
                    document.addEventListener("contextmenu", e), document.addEventListener("selectstart", t), document.addEventListener("copy", n), document.addEventListener("cut", r), document.addEventListener("keydown", o), document.addEventListener("dragstart", a);
                    let s = document.createElement("style");
                    return s.id = "copy-protection-styles", s.textContent = "\n      body {\n        -webkit-user-select: none;\n        -moz-user-select: none;\n        -ms-user-select: none;\n        user-select: none;\n      }\n      \n      input, textarea {\n        -webkit-user-select: text;\n        -moz-user-select: text;\n        -ms-user-select: text;\n        user-select: text;\n      }\n      \n      img {\n        -webkit-user-drag: none;\n        -khtml-user-drag: none;\n        -moz-user-drag: none;\n        -o-user-drag: none;\n        user-drag: none;\n        pointer-events: none;\n      }\n    ", document.head.appendChild(s), () => {
                        document.removeEventListener("contextmenu", e), document.removeEventListener("selectstart", t), document.removeEventListener("copy", n), document.removeEventListener("cut", r), document.removeEventListener("keydown", o), document.removeEventListener("dragstart", a);
                        let s = document.getElementById("copy-protection-styles");
                        s && s.remove()
                    }
                }, []), null
            }
        },
        4006: function(e, t, n) {
            "use strict";
            n.d(t, {
                DomainNotice: function() {
                    return c
                }
            });
            var r = n(7437),
                o = n(2265),
                a = n(9763);
            let s = (0, a.Z)("ShieldCheck", [
                    ["path", {
                        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
                        key: "oel41y"
                    }],
                    ["path", {
                        d: "m9 12 2 2 4-4",
                        key: "dzmm74"
                    }]
                ]),
                l = (0, a.Z)("AlertTriangle", [
                    ["path", {
                        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",
                        key: "c3ski4"
                    }],
                    ["path", {
                        d: "M12 9v4",
                        key: "juzpu7"
                    }],
                    ["path", {
                        d: "M12 17h.01",
                        key: "p32p05"
                    }]
                ]),
                i = (0, a.Z)("X", [
                    ["path", {
                        d: "M18 6 6 18",
                        key: "1bl5f8"
                    }],
                    ["path", {
                        d: "m6 6 12 12",
                        key: "d8bk6v"
                    }]
                ]);

            function c() {
                let [e, t] = (0, o.useState)(!0), [n, a] = (0, o.useState)(!0);
                return ((0, o.useEffect)(() => {
                    let e = window.location.hostname;
                    a(["yetweak.com", "www.yetweak.com", "localhost"].some(t => e === t || e.endsWith("." + t))), sessionStorage.getItem("domainNoticeDismissed") && t(!1)
                }, []), e) ? (0, r.jsx)("div", {
                    className: "fixed top-0 left-0 right-0 z-50 ".concat(n ? "bg-gradient-to-r from-emerald-900/95 to-green-900/95" : "bg-gradient-to-r from-red-900/95 to-rose-900/95", " backdrop-blur-sm border-b ").concat(n ? "border-emerald-500/30" : "border-red-500/30", " shadow-lg"),
                    children: (0, r.jsx)("div", {
                        className: "container mx-auto px-4 py-2.5",
                        children: (0, r.jsxs)("div", {
                            className: "flex items-center justify-between gap-4",
                            children: [(0, r.jsxs)("div", {
                                className: "flex items-center gap-3 flex-1",
                                children: [n ? (0, r.jsx)(s, {
                                    className: "w-5 h-5 text-emerald-400 flex-shrink-0"
                                }) : (0, r.jsx)(l, {
                                    className: "w-5 h-5 text-red-400 flex-shrink-0 animate-pulse"
                                }), (0, r.jsx)("p", {
                                    className: "text-sm text-white",
                                    children: n ? (0, r.jsxs)(r.Fragment, {
                                        children: [(0, r.jsx)("span", {
                                            className: "font-medium",
                                            children: "\uD83D\uDD12 Official Website:"
                                        }), " ", "Always verify you're on", " ", (0, r.jsxs)("span", {
                                            className: "font-bold",
                                            children: ["yetweak", (0, r.jsx)("span", {
                                                className: "text-emerald-400 font-extrabold",
                                                children: ".com"
                                            })]
                                        }), " ", "- Beware of fake copies!"]
                                    }) : (0, r.jsxs)(r.Fragment, {
                                        children: [(0, r.jsx)("span", {
                                            className: "font-bold text-red-300",
                                            children: "⚠️ WARNING:"
                                        }), " ", "This may be a ", (0, r.jsx)("span", {
                                            className: "font-bold",
                                            children: "FAKE"
                                        }), " website!", " ", "The official site is", " ", (0, r.jsxs)("a", {
                                            href: "https://yetweak.com",
                                            className: "font-bold text-white underline hover:text-emerald-400 transition-colors",
                                            children: ["yetweak", (0, r.jsx)("span", {
                                                className: "text-emerald-400",
                                                children: ".com"
                                            })]
                                        })]
                                    })
                                })]
                            }), (0, r.jsxs)("div", {
                                className: "flex items-center gap-3 flex-shrink-0",
                                children: [n && (0, r.jsxs)("div", {
                                    className: "hidden sm:flex items-center gap-1.5 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30",
                                    children: [(0, r.jsx)("div", {
                                        className: "w-2 h-2 bg-emerald-400 rounded-full animate-pulse"
                                    }), (0, r.jsx)("span", {
                                        className: "text-xs font-medium text-emerald-300",
                                        children: "Verified"
                                    })]
                                }), (0, r.jsx)("button", {
                                    onClick: () => {
                                        t(!1), sessionStorage.setItem("domainNoticeDismissed", "true")
                                    },
                                    className: "p-1.5 rounded-full transition-colors ".concat(n ? "hover:bg-emerald-500/20 text-emerald-300" : "hover:bg-red-500/20 text-red-300"),
                                    "aria-label": "Dismiss notice",
                                    children: (0, r.jsx)(i, {
                                        className: "w-4 h-4"
                                    })
                                })]
                            })]
                        })
                    })
                }) : null
            }
        },
        9763: function(e, t, n) {
            "use strict";
            n.d(t, {
                Z: function() {
                    return s
                }
            });
            var r = n(2265),
                o = {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: 24,
                    height: 24,
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 2,
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                };
            let a = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim(),
                s = (e, t) => {
                    let n = (0, r.forwardRef)((n, s) => {
                        let {
                            color: l = "currentColor",
                            size: i = 24,
                            strokeWidth: c = 2,
                            absoluteStrokeWidth: d,
                            className: u = "",
                            children: f,
                            ...m
                        } = n;
                        return (0, r.createElement)("svg", {
                            ref: s,
                            ...o,
                            width: i,
                            height: i,
                            stroke: l,
                            strokeWidth: d ? 24 * Number(c) / Number(i) : c,
                            className: ["lucide", "lucide-".concat(a(e)), u].join(" "),
                            ...m
                        }, [...t.map(e => {
                            let [t, n] = e;
                            return (0, r.createElement)(t, n)
                        }), ...Array.isArray(f) ? f : [f]])
                    });
                    return n.displayName = "".concat(e), n
                }
        },
        8221: function(e, t) {
            "use strict";
            let n;
            Object.defineProperty(t, "__esModule", {
                    value: !0
                }),
                function(e, t) {
                    for (var n in t) Object.defineProperty(e, n, {
                        enumerable: !0,
                        get: t[n]
                    })
                }(t, {
                    DOMAttributeNames: function() {
                        return r
                    },
                    default: function() {
                        return s
                    },
                    isEqualNode: function() {
                        return a
                    }
                });
            let r = {
                acceptCharset: "accept-charset",
                className: "class",
                htmlFor: "for",
                httpEquiv: "http-equiv",
                noModule: "noModule"
            };

            function o(e) {
                let {
                    type: t,
                    props: n
                } = e, o = document.createElement(t);
                for (let e in n) {
                    if (!n.hasOwnProperty(e) || "children" === e || "dangerouslySetInnerHTML" === e || void 0 === n[e]) continue;
                    let a = r[e] || e.toLowerCase();
                    "script" === t && ("async" === a || "defer" === a || "noModule" === a) ? o[a] = !!n[e] : o.setAttribute(a, n[e])
                }
                let {
                    children: a,
                    dangerouslySetInnerHTML: s
                } = n;
                return s ? o.innerHTML = s.__html || "" : a && (o.textContent = "string" == typeof a ? a : Array.isArray(a) ? a.join("") : ""), o
            }

            function a(e, t) {
                if (e instanceof HTMLElement && t instanceof HTMLElement) {
                    let n = t.getAttribute("nonce");
                    if (n && !e.getAttribute("nonce")) {
                        let r = t.cloneNode(!0);
                        return r.setAttribute("nonce", ""), r.nonce = n, n === e.nonce && e.isEqualNode(r)
                    }
                }
                return e.isEqualNode(t)
            }

            function s() {
                return {
                    mountedInstances: new Set,
                    updateHead: e => {
                        let t = {};
                        e.forEach(e => {
                            if ("link" === e.type && e.props["data-optimized-fonts"]) {
                                if (document.querySelector('style[data-href="' + e.props["data-href"] + '"]')) return;
                                e.props.href = e.props["data-href"], e.props["data-href"] = void 0
                            }
                            let n = t[e.type] || [];
                            n.push(e), t[e.type] = n
                        });
                        let r = t.title ? t.title[0] : null,
                            o = "";
                        if (r) {
                            let {
                                children: e
                            } = r.props;
                            o = "string" == typeof e ? e : Array.isArray(e) ? e.join("") : ""
                        }
                        o !== document.title && (document.title = o), ["meta", "base", "link", "style", "script"].forEach(e => {
                            n(e, t[e] || [])
                        })
                    }
                }
            }
            n = (e, t) => {
                let n = document.getElementsByTagName("head")[0],
                    r = n.querySelector("meta[name=next-head-count]"),
                    s = Number(r.content),
                    l = [];
                for (let t = 0, n = r.previousElementSibling; t < s; t++, n = (null == n ? void 0 : n.previousElementSibling) || null) {
                    var i;
                    (null == n ? void 0 : null == (i = n.tagName) ? void 0 : i.toLowerCase()) === e && l.push(n)
                }
                let c = t.map(o).filter(e => {
                    for (let t = 0, n = l.length; t < n; t++)
                        if (a(l[t], e)) return l.splice(t, 1), !1;
                    return !0
                });
                l.forEach(e => {
                    var t;
                    return null == (t = e.parentNode) ? void 0 : t.removeChild(e)
                }), c.forEach(e => n.insertBefore(e, r)), r.content = (s - l.length + c.length).toString()
            }, ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        3515: function(e, t) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                    value: !0
                }),
                function(e, t) {
                    for (var n in t) Object.defineProperty(e, n, {
                        enumerable: !0,
                        get: t[n]
                    })
                }(t, {
                    cancelIdleCallback: function() {
                        return r
                    },
                    requestIdleCallback: function() {
                        return n
                    }
                });
            let n = "undefined" != typeof self && self.requestIdleCallback && self.requestIdleCallback.bind(window) || function(e) {
                    let t = Date.now();
                    return self.setTimeout(function() {
                        e({
                            didTimeout: !1,
                            timeRemaining: function() {
                                return Math.max(0, 50 - (Date.now() - t))
                            }
                        })
                    }, 1)
                },
                r = "undefined" != typeof self && self.cancelIdleCallback && self.cancelIdleCallback.bind(window) || function(e) {
                    return clearTimeout(e)
                };
            ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        8003: function(e, t, n) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                    value: !0
                }),
                function(e, t) {
                    for (var n in t) Object.defineProperty(e, n, {
                        enumerable: !0,
                        get: t[n]
                    })
                }(t, {
                    default: function() {
                        return v
                    },
                    handleClientScriptLoad: function() {
                        return y
                    },
                    initScriptLoader: function() {
                        return b
                    }
                });
            let r = n(7043),
                o = n(3099),
                a = n(7437),
                s = r._(n(4887)),
                l = o._(n(2265)),
                i = n(8701),
                c = n(8221),
                d = n(3515),
                u = new Map,
                f = new Set,
                m = ["onLoad", "onReady", "dangerouslySetInnerHTML", "children", "onError", "strategy", "stylesheets"],
                p = e => {
                    if (s.default.preinit) {
                        e.forEach(e => {
                            s.default.preinit(e, {
                                as: "style"
                            })
                        });
                        return
                    }
                    if ("undefined" != typeof window) {
                        let t = document.head;
                        e.forEach(e => {
                            let n = document.createElement("link");
                            n.type = "text/css", n.rel = "stylesheet", n.href = e, t.appendChild(n)
                        })
                    }
                },
                h = e => {
                    let {
                        src: t,
                        id: n,
                        onLoad: r = () => {},
                        onReady: o = null,
                        dangerouslySetInnerHTML: a,
                        children: s = "",
                        strategy: l = "afterInteractive",
                        onError: i,
                        stylesheets: d
                    } = e, h = n || t;
                    if (h && f.has(h)) return;
                    if (u.has(t)) {
                        f.add(h), u.get(t).then(r, i);
                        return
                    }
                    let y = () => {
                            o && o(), f.add(h)
                        },
                        b = document.createElement("script"),
                        g = new Promise((e, t) => {
                            b.addEventListener("load", function(t) {
                                e(), r && r.call(this, t), y()
                            }), b.addEventListener("error", function(e) {
                                t(e)
                            })
                        }).catch(function(e) {
                            i && i(e)
                        });
                    for (let [n, r] of (a ? (b.innerHTML = a.__html || "", y()) : s ? (b.textContent = "string" == typeof s ? s : Array.isArray(s) ? s.join("") : "", y()) : t && (b.src = t, u.set(t, g)), Object.entries(e))) {
                        if (void 0 === r || m.includes(n)) continue;
                        let e = c.DOMAttributeNames[n] || n.toLowerCase();
                        b.setAttribute(e, r)
                    }
                    "worker" === l && b.setAttribute("type", "text/partytown"), b.setAttribute("data-nscript", l), d && p(d), document.body.appendChild(b)
                };

            function y(e) {
                let {
                    strategy: t = "afterInteractive"
                } = e;
                "lazyOnload" === t ? window.addEventListener("load", () => {
                    (0, d.requestIdleCallback)(() => h(e))
                }) : h(e)
            }

            function b(e) {
                e.forEach(y), [...document.querySelectorAll('[data-nscript="beforeInteractive"]'), ...document.querySelectorAll('[data-nscript="beforePageRender"]')].forEach(e => {
                    let t = e.id || e.getAttribute("src");
                    f.add(t)
                })
            }

            function g(e) {
                let {
                    id: t,
                    src: n = "",
                    onLoad: r = () => {},
                    onReady: o = null,
                    strategy: c = "afterInteractive",
                    onError: u,
                    stylesheets: m,
                    ...p
                } = e, {
                    updateScripts: y,
                    scripts: b,
                    getIsSsr: g,
                    appDir: v,
                    nonce: x
                } = (0, l.useContext)(i.HeadManagerContext), w = (0, l.useRef)(!1);
                (0, l.useEffect)(() => {
                    let e = t || n;
                    w.current || (o && e && f.has(e) && o(), w.current = !0)
                }, [o, t, n]);
                let _ = (0, l.useRef)(!1);
                if ((0, l.useEffect)(() => {
                        !_.current && ("afterInteractive" === c ? h(e) : "lazyOnload" === c && ("complete" === document.readyState ? (0, d.requestIdleCallback)(() => h(e)) : window.addEventListener("load", () => {
                            (0, d.requestIdleCallback)(() => h(e))
                        })), _.current = !0)
                    }, [e, c]), ("beforeInteractive" === c || "worker" === c) && (y ? (b[c] = (b[c] || []).concat([{
                        id: t,
                        src: n,
                        onLoad: r,
                        onReady: o,
                        onError: u,
                        ...p
                    }]), y(b)) : g && g() ? f.add(t || n) : g && !g() && h(e)), v) {
                    if (m && m.forEach(e => {
                            s.default.preinit(e, {
                                as: "style"
                            })
                        }), "beforeInteractive" === c) return n ? (s.default.preload(n, p.integrity ? {
                        as: "script",
                        integrity: p.integrity,
                        nonce: x,
                        crossOrigin: p.crossOrigin
                    } : {
                        as: "script",
                        nonce: x,
                        crossOrigin: p.crossOrigin
                    }), (0, a.jsx)("script", {
                        nonce: x,
                        dangerouslySetInnerHTML: {
                            __html: "(self.__next_s=self.__next_s||[]).push(" + JSON.stringify([n, { ...p,
                                id: t
                            }]) + ")"
                        }
                    })) : (p.dangerouslySetInnerHTML && (p.children = p.dangerouslySetInnerHTML.__html, delete p.dangerouslySetInnerHTML), (0, a.jsx)("script", {
                        nonce: x,
                        dangerouslySetInnerHTML: {
                            __html: "(self.__next_s=self.__next_s||[]).push(" + JSON.stringify([0, { ...p,
                                id: t
                            }]) + ")"
                        }
                    }));
                    "afterInteractive" === c && n && s.default.preload(n, p.integrity ? {
                        as: "script",
                        integrity: p.integrity,
                        nonce: x,
                        crossOrigin: p.crossOrigin
                    } : {
                        as: "script",
                        nonce: x,
                        crossOrigin: p.crossOrigin
                    })
                }
                return null
            }
            Object.defineProperty(g, "__nextScript", {
                value: !0
            });
            let v = g;
            ("function" == typeof t.default || "object" == typeof t.default && null !== t.default) && void 0 === t.default.__esModule && (Object.defineProperty(t.default, "__esModule", {
                value: !0
            }), Object.assign(t.default, t), e.exports = t.default)
        },
        7960: function() {},
        4742: function(e) {
            e.exports = {
                style: {
                    fontFamily: "'__Inter_f367f3', '__Inter_Fallback_f367f3'",
                    fontStyle: "normal"
                },
                className: "__className_f367f3"
            }
        }
    },
    function(e) {
        e.O(0, [540, 971, 117, 744], function() {
            return e(e.s = 666)
        }), _N_E = e.O()
    }
]);
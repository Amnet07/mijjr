(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [931], {
        5040: function(e, t, n) {
            Promise.resolve().then(n.bind(n, 2025))
        },
        2025: function(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                default: function() {
                    return g
                },
                dynamic: function() {
                    return m
                }
            });
            var r = n(7437),
                a = n(2265),
                o = n(521),
                i = n(8614);
            let l = (0, n(9763).Z)("Search", [
                ["circle", {
                    cx: "11",
                    cy: "11",
                    r: "8",
                    key: "4ej97u"
                }],
                ["path", {
                    d: "m21 21-4.3-4.3",
                    key: "1qie3q"
                }]
            ]);
            var s = n(5186);
            async function c(e) {
                let t = await fetch("".concat("", "/api/games?search=").concat(encodeURIComponent(e)));
                if (!t.ok) throw Error("Failed to search games");
                return t.json()
            }
            async function d(e) {
                let t = await fetch("".concat("", "/api/apps?search=").concat(encodeURIComponent(e)));
                if (!t.ok) throw Error("Failed to search apps");
                return t.json()
            }
            var f = n(7648),
                u = n(3145);
            let m = "force-dynamic";

            function g() {
                let [e, t] = (0, a.useState)(""), [n, m] = (0, a.useState)([]), [g, h] = (0, a.useState)([]), [p, x] = (0, a.useState)(!1);
                (0, a.useEffect)(() => {
                    let t = setTimeout(() => {
                        e.trim().length >= 1 ? (y(), x(!0)) : (x(!1), m([]), h([]))
                    }, 300);
                    return () => clearTimeout(t)
                }, [e]);
                let y = async () => {
                    try {
                        let [t, n] = await Promise.all([c(e), d(e)]);
                        m(t || []), h(n || [])
                    } catch (e) {
                        console.error("Search failed:", e), m([]), h([])
                    }
                };
                return (0, r.jsx)("div", {
                    className: "min-h-screen flex flex-col items-center justify-center p-4",
                    children: (0, r.jsxs)(o.E.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .5
                        },
                        className: "w-full max-w-2xl space-y-8",
                        children: [(0, r.jsx)("div", {
                            className: "flex justify-center",
                            children: (0, r.jsx)("div", {
                                className: "w-[300px] h-[300px] relative",
                                children: (0, r.jsx)(u.default, {
                                    src: "/logo.png",
                                    alt: "Platform Logo",
                                    fill: !0,
                                    className: "object-contain",
                                    priority: !0
                                })
                            })
                        }), (0, r.jsxs)("div", {
                            className: "relative",
                            children: [(0, r.jsxs)("div", {
                                className: "relative",
                                children: [(0, r.jsx)(l, {
                                    className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
                                }), (0, r.jsx)(s.I, {
                                    type: "text",
                                    placeholder: "Search for games or apps...",
                                    value: e,
                                    onChange: e => t(e.target.value),
                                    className: "pl-10 h-14 text-lg bg-gray-800 border-gray-700 focus:border-purple-500 focus:ring-purple-500"
                                })]
                            }), (0, r.jsx)(i.M, {
                                children: p && (n.length > 0 || g.length > 0) && (0, r.jsxs)(o.E.div, {
                                    initial: {
                                        opacity: 0,
                                        y: -10
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    exit: {
                                        opacity: 0,
                                        y: -10
                                    },
                                    className: "absolute top-full mt-2 w-full bg-gray-800 border border-gray-700 rounded-lg shadow-2xl max-h-96 overflow-y-auto z-50",
                                    children: [n.length > 0 && (0, r.jsxs)("div", {
                                        className: "p-3",
                                        children: [(0, r.jsx)("div", {
                                            className: "text-xs text-gray-400 uppercase font-semibold mb-2 px-2",
                                            children: "Games"
                                        }), n.map(e => (0, r.jsxs)(f.default, {
                                            href: "/game/".concat(e.id),
                                            className: "flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg transition-colors",
                                            onClick: () => x(!1),
                                            children: [e.icon ? (0, r.jsx)("div", {
                                                className: "relative w-12 h-12 rounded-lg overflow-hidden glow",
                                                children: (0, r.jsx)(u.default, {
                                                    src: e.icon,
                                                    alt: e.name,
                                                    fill: !0,
                                                    className: "object-cover"
                                                })
                                            }) : (0, r.jsx)("div", {
                                                className: "w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center",
                                                children: (0, r.jsx)("span", {
                                                    className: "text-xs",
                                                    children: "\uD83C\uDFAE"
                                                })
                                            }), (0, r.jsxs)("div", {
                                                className: "flex-1",
                                                children: [(0, r.jsx)("div", {
                                                    className: "font-semibold text-white",
                                                    children: e.name
                                                }), (0, r.jsxs)("div", {
                                                    className: "text-sm text-gray-400",
                                                    children: [e.platform, " • ", e.patch_type]
                                                })]
                                            })]
                                        }, e.id))]
                                    }), g.length > 0 && (0, r.jsxs)("div", {
                                        className: "p-3 border-t border-gray-700",
                                        children: [(0, r.jsx)("div", {
                                            className: "text-xs text-gray-400 uppercase font-semibold mb-2 px-2",
                                            children: "Apps"
                                        }), g.map(e => (0, r.jsxs)(f.default, {
                                            href: "/app/".concat(e.id),
                                            className: "flex items-center gap-3 p-3 hover:bg-gray-700 rounded-lg transition-colors",
                                            onClick: () => x(!1),
                                            children: [e.icon ? (0, r.jsx)("div", {
                                                className: "relative w-12 h-12 rounded-lg overflow-hidden glow-cyan",
                                                children: (0, r.jsx)(u.default, {
                                                    src: e.icon,
                                                    alt: e.name,
                                                    fill: !0,
                                                    className: "object-cover"
                                                })
                                            }) : (0, r.jsx)("div", {
                                                className: "w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center",
                                                children: (0, r.jsx)("span", {
                                                    className: "text-xs",
                                                    children: "\uD83D\uDCF1"
                                                })
                                            }), (0, r.jsxs)("div", {
                                                className: "flex-1",
                                                children: [(0, r.jsx)("div", {
                                                    className: "font-semibold text-white",
                                                    children: e.name
                                                }), (0, r.jsxs)("div", {
                                                    className: "text-sm text-gray-400",
                                                    children: [e.platform, " • v", e.version]
                                                })]
                                            })]
                                        }, e.id))]
                                    })]
                                })
                            })]
                        }), (0, r.jsx)(o.E.p, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            transition: {
                                delay: .3
                            },
                            className: "text-center text-gray-400 text-sm",
                            children: "Search for your favorite games and apps to get started"
                        })]
                    })
                })
            }
        },
        5186: function(e, t, n) {
            "use strict";
            n.d(t, {
                I: function() {
                    return i
                }
            });
            var r = n(7437),
                a = n(2265),
                o = n(4508);
            let i = a.forwardRef((e, t) => {
                let {
                    className: n,
                    type: a,
                    ...i
                } = e;
                return (0, r.jsx)("input", {
                    type: a,
                    className: (0, o.cn)("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", n),
                    ref: t,
                    ...i
                })
            });
            i.displayName = "Input"
        },
        4508: function(e, t, n) {
            "use strict";
            n.d(t, {
                $t: function() {
                    return c
                },
                Tf: function() {
                    return l
                },
                Uc: function() {
                    return s
                },
                cn: function() {
                    return o
                },
                uI: function() {
                    return i
                }
            });
            var r = n(1994),
                a = n(3335);

            function o() {
                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return (0, a.m6)((0, r.W)(t))
            }

            function i(e) {
                let t = function(e) {
                    let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
                    return t ? {
                        r: parseInt(t[1], 16),
                        g: parseInt(t[2], 16),
                        b: parseInt(t[3], 16)
                    } : null
                }(e);
                return t ? "linear-gradient(to right, rgba(".concat(t.r, ", ").concat(t.g, ", ").concat(t.b, ", 0.6), rgba(").concat(t.r, ", ").concat(t.g, ", ").concat(t.b, ", 0.9))") : "linear-gradient(to right, ".concat(e, ", ").concat(e, ")")
            }

            function l() {
                let e = ["Epic", "Pro", "Mega", "Super", "Ultra", "Master", "Elite", "Legend", "King", "Queen"],
                    t = ["Gamer", "Player", "Warrior", "Hunter", "Knight", "Dragon", "Phoenix", "Wolf", "Tiger", "Lion"];
                return "".concat(e[Math.floor(Math.random() * e.length)]).concat(t[Math.floor(Math.random() * t.length)]).concat(Math.floor(9999 * Math.random()))
            }

            function s() {
                let e = [{
                    name: "United States",
                    code: "US",
                    flag: String.fromCodePoint(127482, 127480)
                }, {
                    name: "United Kingdom",
                    code: "GB",
                    flag: String.fromCodePoint(127468, 127463)
                }, {
                    name: "Canada",
                    code: "CA",
                    flag: String.fromCodePoint(127464, 127462)
                }, {
                    name: "Australia",
                    code: "AU",
                    flag: String.fromCodePoint(127462, 127482)
                }, {
                    name: "Germany",
                    code: "DE",
                    flag: String.fromCodePoint(127465, 127466)
                }, {
                    name: "France",
                    code: "FR",
                    flag: String.fromCodePoint(127467, 127479)
                }, {
                    name: "Spain",
                    code: "ES",
                    flag: String.fromCodePoint(127466, 127480)
                }, {
                    name: "Italy",
                    code: "IT",
                    flag: String.fromCodePoint(127470, 127481)
                }, {
                    name: "Brazil",
                    code: "BR",
                    flag: String.fromCodePoint(127463, 127479)
                }, {
                    name: "Mexico",
                    code: "MX",
                    flag: String.fromCodePoint(127474, 127485)
                }, {
                    name: "Japan",
                    code: "JP",
                    flag: String.fromCodePoint(127471, 127477)
                }, {
                    name: "South Korea",
                    code: "KR",
                    flag: String.fromCodePoint(127472, 127479)
                }, {
                    name: "India",
                    code: "IN",
                    flag: String.fromCodePoint(127470, 127475)
                }, {
                    name: "Netherlands",
                    code: "NL",
                    flag: String.fromCodePoint(127475, 127473)
                }, {
                    name: "Sweden",
                    code: "SE",
                    flag: String.fromCodePoint(127480, 127466)
                }, {
                    name: "Norway",
                    code: "NO",
                    flag: String.fromCodePoint(127475, 127476)
                }, {
                    name: "Denmark",
                    code: "DK",
                    flag: String.fromCodePoint(127465, 127472)
                }, {
                    name: "Poland",
                    code: "PL",
                    flag: String.fromCodePoint(127477, 127473)
                }, {
                    name: "Turkey",
                    code: "TR",
                    flag: String.fromCodePoint(127481, 127479)
                }, {
                    name: "Argentina",
                    code: "AR",
                    flag: String.fromCodePoint(127462, 127479)
                }, {
                    name: "Russia",
                    code: "RU",
                    flag: String.fromCodePoint(127479, 127482)
                }, {
                    name: "China",
                    code: "CN",
                    flag: String.fromCodePoint(127464, 127475)
                }, {
                    name: "Thailand",
                    code: "TH",
                    flag: String.fromCodePoint(127481, 127469)
                }, {
                    name: "Philippines",
                    code: "PH",
                    flag: String.fromCodePoint(127477, 127469)
                }];
                return e[Math.floor(Math.random() * e.length)]
            }

            function c() {
                return Math.floor(9 * Math.random()) + 12
            }
        },
        8614: function(e, t, n) {
            "use strict";
            n.d(t, {
                M: function() {
                    return x
                }
            });
            var r = n(7437),
                a = n(2265),
                o = n(8881),
                i = n(3576),
                l = n(4252),
                s = n(5750);
            class c extends a.Component {
                getSnapshotBeforeUpdate(e) {
                    let t = this.props.childRef.current;
                    if (t && e.isPresent && !this.props.isPresent) {
                        let e = this.props.sizeRef.current;
                        e.height = t.offsetHeight || 0, e.width = t.offsetWidth || 0, e.top = t.offsetTop, e.left = t.offsetLeft
                    }
                    return null
                }
                componentDidUpdate() {}
                render() {
                    return this.props.children
                }
            }

            function d(e) {
                let {
                    children: t,
                    isPresent: n
                } = e, o = (0, a.useId)(), i = (0, a.useRef)(null), l = (0, a.useRef)({
                    width: 0,
                    height: 0,
                    top: 0,
                    left: 0
                }), {
                    nonce: d
                } = (0, a.useContext)(s._);
                return (0, a.useInsertionEffect)(() => {
                    let {
                        width: e,
                        height: t,
                        top: r,
                        left: a
                    } = l.current;
                    if (n || !i.current || !e || !t) return;
                    i.current.dataset.motionPopId = o;
                    let s = document.createElement("style");
                    return d && (s.nonce = d), document.head.appendChild(s), s.sheet && s.sheet.insertRule('\n          [data-motion-pop-id="'.concat(o, '"] {\n            position: absolute !important;\n            width: ').concat(e, "px !important;\n            height: ").concat(t, "px !important;\n            top: ").concat(r, "px !important;\n            left: ").concat(a, "px !important;\n          }\n        ")), () => {
                        document.head.removeChild(s)
                    }
                }, [n]), (0, r.jsx)(c, {
                    isPresent: n,
                    childRef: i,
                    sizeRef: l,
                    children: a.cloneElement(t, {
                        ref: i
                    })
                })
            }
            let f = e => {
                let {
                    children: t,
                    initial: n,
                    isPresent: o,
                    onExitComplete: s,
                    custom: c,
                    presenceAffectsLayout: f,
                    mode: m
                } = e, g = (0, i.h)(u), h = (0, a.useId)(), p = (0, a.useCallback)(e => {
                    for (let t of (g.set(e, !0), g.values()))
                        if (!t) return;
                    s && s()
                }, [g, s]), x = (0, a.useMemo)(() => ({
                    id: h,
                    initial: n,
                    isPresent: o,
                    custom: c,
                    onExitComplete: p,
                    register: e => (g.set(e, !1), () => g.delete(e))
                }), f ? [Math.random(), p] : [o, p]);
                return (0, a.useMemo)(() => {
                    g.forEach((e, t) => g.set(t, !1))
                }, [o]), a.useEffect(() => {
                    o || g.size || !s || s()
                }, [o]), "popLayout" === m && (t = (0, r.jsx)(d, {
                    isPresent: o,
                    children: t
                })), (0, r.jsx)(l.O.Provider, {
                    value: x,
                    children: t
                })
            };

            function u() {
                return new Map
            }
            var m = n(9637);
            let g = e => e.key || "";

            function h(e) {
                let t = [];
                return a.Children.forEach(e, e => {
                    (0, a.isValidElement)(e) && t.push(e)
                }), t
            }
            var p = n(1534);
            let x = e => {
                let {
                    children: t,
                    custom: n,
                    initial: l = !0,
                    onExitComplete: s,
                    presenceAffectsLayout: c = !0,
                    mode: d = "sync",
                    propagate: u = !1
                } = e, [x, y] = (0, m.oO)(u), v = (0, a.useMemo)(() => h(t), [t]), j = u && !x ? [] : v.map(g), b = (0, a.useRef)(!0), C = (0, a.useRef)(v), S = (0, i.h)(() => new Map), [N, P] = (0, a.useState)(v), [w, E] = (0, a.useState)(v);
                (0, p.L)(() => {
                    b.current = !1, C.current = v;
                    for (let e = 0; e < w.length; e++) {
                        let t = g(w[e]);
                        j.includes(t) ? S.delete(t) : !0 !== S.get(t) && S.set(t, !1)
                    }
                }, [w, j.length, j.join("-")]);
                let M = [];
                if (v !== N) {
                    let e = [...v];
                    for (let t = 0; t < w.length; t++) {
                        let n = w[t],
                            r = g(n);
                        j.includes(r) || (e.splice(t, 0, n), M.push(n))
                    }
                    "wait" === d && M.length && (e = M), E(h(e)), P(v);
                    return
                }
                let {
                    forceRender: R
                } = (0, a.useContext)(o.p);
                return (0, r.jsx)(r.Fragment, {
                    children: w.map(e => {
                        let t = g(e),
                            a = (!u || !!x) && (v === w || j.includes(t));
                        return (0, r.jsx)(f, {
                            isPresent: a,
                            initial: (!b.current || !!l) && void 0,
                            custom: a ? void 0 : n,
                            presenceAffectsLayout: c,
                            mode: d,
                            onExitComplete: a ? void 0 : () => {
                                if (!S.has(t)) return;
                                S.set(t, !0);
                                let e = !0;
                                S.forEach(t => {
                                    t || (e = !1)
                                }), e && (null == R || R(), E(C.current), u && (null == y || y()), s && s())
                            },
                            children: e
                        }, t)
                    })
                })
            }
        }
    },
    function(e) {
        e.O(0, [137, 521, 451, 145, 971, 117, 744], function() {
            return e(e.s = 5040)
        }), _N_E = e.O()
    }
]);
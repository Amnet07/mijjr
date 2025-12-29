"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [570], {
        9763: function(e, t, n) {
            n.d(t, {
                Z: function() {
                    return i
                }
            });
            var r = n(2265),
                l = {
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
            let o = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().trim(),
                i = (e, t) => {
                    let n = (0, r.forwardRef)((n, i) => {
                        let {
                            color: u = "currentColor",
                            size: s = 24,
                            strokeWidth: c = 2,
                            absoluteStrokeWidth: a,
                            className: d = "",
                            children: f,
                            ...p
                        } = n;
                        return (0, r.createElement)("svg", {
                            ref: i,
                            ...l,
                            width: s,
                            height: s,
                            stroke: u,
                            strokeWidth: a ? 24 * Number(c) / Number(s) : c,
                            className: ["lucide", "lucide-".concat(o(e)), d].join(" "),
                            ...p
                        }, [...t.map(e => {
                            let [t, n] = e;
                            return (0, r.createElement)(t, n)
                        }), ...Array.isArray(f) ? f : [f]])
                    });
                    return n.displayName = "".concat(e), n
                }
        },
        6657: function(e, t, n) {
            n.d(t, {
                Z: function() {
                    return r
                }
            });
            let r = (0, n(9763).Z)("Apple", [
                ["path", {
                    d: "M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z",
                    key: "3s7exb"
                }],
                ["path", {
                    d: "M10 2c1 .5 2 2 2 5",
                    key: "fcco2y"
                }]
            ])
        },
        3276: function(e, t, n) {
            n.d(t, {
                Z: function() {
                    return r
                }
            });
            let r = (0, n(9763).Z)("Play", [
                ["polygon", {
                    points: "5 3 19 12 5 21 5 3",
                    key: "191637"
                }]
            ])
        },
        5805: function(e, t, n) {
            n.d(t, {
                Z: function() {
                    return r
                }
            });
            let r = (0, n(9763).Z)("Users", [
                ["path", {
                    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
                    key: "1yyitq"
                }],
                ["circle", {
                    cx: "9",
                    cy: "7",
                    r: "4",
                    key: "nufk8"
                }],
                ["path", {
                    d: "M22 21v-2a4 4 0 0 0-3-3.87",
                    key: "kshegd"
                }],
                ["path", {
                    d: "M16 3.13a4 4 0 0 1 0 7.75",
                    key: "1da9ce"
                }]
            ])
        },
        5523: function(e, t, n) {
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), Object.defineProperty(t, "RouterContext", {
                enumerable: !0,
                get: function() {
                    return r
                }
            });
            let r = n(7043)._(n(2265)).default.createContext(null)
        },
        535: function(e, t, n) {
            n.d(t, {
                j: function() {
                    return i
                }
            });
            var r = n(1994);
            let l = e => "boolean" == typeof e ? `${e}` : 0 === e ? "0" : e,
                o = r.W,
                i = (e, t) => n => {
                    var r;
                    if ((null == t ? void 0 : t.variants) == null) return o(e, null == n ? void 0 : n.class, null == n ? void 0 : n.className);
                    let {
                        variants: i,
                        defaultVariants: u
                    } = t, s = Object.keys(i).map(e => {
                        let t = null == n ? void 0 : n[e],
                            r = null == u ? void 0 : u[e];
                        if (null === t) return null;
                        let o = l(t) || l(r);
                        return i[e][o]
                    }), c = n && Object.entries(n).reduce((e, t) => {
                        let [n, r] = t;
                        return void 0 === r || (e[n] = r), e
                    }, {});
                    return o(e, s, null == t ? void 0 : null === (r = t.compoundVariants) || void 0 === r ? void 0 : r.reduce((e, t) => {
                        let {
                            class: n,
                            className: r,
                            ...l
                        } = t;
                        return Object.entries(l).every(e => {
                            let [t, n] = e;
                            return Array.isArray(n) ? n.includes({ ...u,
                                ...c
                            }[t]) : ({ ...u,
                                ...c
                            })[t] === n
                        }) ? [...e, n, r] : e
                    }, []), null == n ? void 0 : n.class, null == n ? void 0 : n.className)
                }
        },
        8614: function(e, t, n) {
            n.d(t, {
                M: function() {
                    return y
                }
            });
            var r = n(7437),
                l = n(2265),
                o = n(8881),
                i = n(3576),
                u = n(4252),
                s = n(5750);
            class c extends l.Component {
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

            function a(e) {
                let {
                    children: t,
                    isPresent: n
                } = e, o = (0, l.useId)(), i = (0, l.useRef)(null), u = (0, l.useRef)({
                    width: 0,
                    height: 0,
                    top: 0,
                    left: 0
                }), {
                    nonce: a
                } = (0, l.useContext)(s._);
                return (0, l.useInsertionEffect)(() => {
                    let {
                        width: e,
                        height: t,
                        top: r,
                        left: l
                    } = u.current;
                    if (n || !i.current || !e || !t) return;
                    i.current.dataset.motionPopId = o;
                    let s = document.createElement("style");
                    return a && (s.nonce = a), document.head.appendChild(s), s.sheet && s.sheet.insertRule('\n          [data-motion-pop-id="'.concat(o, '"] {\n            position: absolute !important;\n            width: ').concat(e, "px !important;\n            height: ").concat(t, "px !important;\n            top: ").concat(r, "px !important;\n            left: ").concat(l, "px !important;\n          }\n        ")), () => {
                        document.head.removeChild(s)
                    }
                }, [n]), (0, r.jsx)(c, {
                    isPresent: n,
                    childRef: i,
                    sizeRef: u,
                    children: l.cloneElement(t, {
                        ref: i
                    })
                })
            }
            let d = e => {
                let {
                    children: t,
                    initial: n,
                    isPresent: o,
                    onExitComplete: s,
                    custom: c,
                    presenceAffectsLayout: d,
                    mode: p
                } = e, h = (0, i.h)(f), m = (0, l.useId)(), v = (0, l.useCallback)(e => {
                    for (let t of (h.set(e, !0), h.values()))
                        if (!t) return;
                    s && s()
                }, [h, s]), y = (0, l.useMemo)(() => ({
                    id: m,
                    initial: n,
                    isPresent: o,
                    custom: c,
                    onExitComplete: v,
                    register: e => (h.set(e, !1), () => h.delete(e))
                }), d ? [Math.random(), v] : [o, v]);
                return (0, l.useMemo)(() => {
                    h.forEach((e, t) => h.set(t, !1))
                }, [o]), l.useEffect(() => {
                    o || h.size || !s || s()
                }, [o]), "popLayout" === p && (t = (0, r.jsx)(a, {
                    isPresent: o,
                    children: t
                })), (0, r.jsx)(u.O.Provider, {
                    value: y,
                    children: t
                })
            };

            function f() {
                return new Map
            }
            var p = n(9637);
            let h = e => e.key || "";

            function m(e) {
                let t = [];
                return l.Children.forEach(e, e => {
                    (0, l.isValidElement)(e) && t.push(e)
                }), t
            }
            var v = n(1534);
            let y = e => {
                let {
                    children: t,
                    custom: n,
                    initial: u = !0,
                    onExitComplete: s,
                    presenceAffectsLayout: c = !0,
                    mode: a = "sync",
                    propagate: f = !1
                } = e, [y, k] = (0, p.oO)(f), g = (0, l.useMemo)(() => m(t), [t]), x = f && !y ? [] : g.map(h), w = (0, l.useRef)(!0), C = (0, l.useRef)(g), b = (0, i.h)(() => new Map), [j, E] = (0, l.useState)(g), [M, R] = (0, l.useState)(g);
                (0, v.L)(() => {
                    w.current = !1, C.current = g;
                    for (let e = 0; e < M.length; e++) {
                        let t = h(M[e]);
                        x.includes(t) ? b.delete(t) : !0 !== b.get(t) && b.set(t, !1)
                    }
                }, [M, x.length, x.join("-")]);
                let P = [];
                if (g !== j) {
                    let e = [...g];
                    for (let t = 0; t < M.length; t++) {
                        let n = M[t],
                            r = h(n);
                        x.includes(r) || (e.splice(t, 0, n), P.push(n))
                    }
                    "wait" === a && P.length && (e = P), R(m(e)), E(g);
                    return
                }
                let {
                    forceRender: N
                } = (0, l.useContext)(o.p);
                return (0, r.jsx)(r.Fragment, {
                    children: M.map(e => {
                        let t = h(e),
                            l = (!f || !!y) && (g === M || x.includes(t));
                        return (0, r.jsx)(d, {
                            isPresent: l,
                            initial: (!w.current || !!u) && void 0,
                            custom: l ? void 0 : n,
                            presenceAffectsLayout: c,
                            mode: a,
                            onExitComplete: l ? void 0 : () => {
                                if (!b.has(t)) return;
                                b.set(t, !0);
                                let e = !0;
                                b.forEach(t => {
                                    t || (e = !1)
                                }), e && (null == N || N(), R(C.current), f && (null == k || k()), s && s())
                            },
                            children: e
                        }, t)
                    })
                })
            }
        }
    }
]);
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [184], {
        652: function(e, t, a) {
            Promise.resolve().then(a.bind(a, 6521))
        },
        6521: function(e, t, a) {
            "use strict";
            a.d(t, {
                default: function() {
                    return N
                }
            });
            var s = a(7437),
                r = a(2265),
                l = a(521),
                o = a(2141),
                c = a(1913),
                n = a(4508);

            function i(e) {
                let {
                    color: t,
                    className: a,
                    ...r
                } = e;
                return (0, s.jsx)("input", {
                    className: (0, n.cn)("w-full px-4 py-3 bg-gray-800 border-2 rounded-lg text-white placeholder-gray-400 focus:outline-none transition-all duration-300", a),
                    style: {
                        borderColor: "#374151",
                        boxShadow: "0 0 0 0px ".concat(t)
                    },
                    onFocus: e => {
                        e.target.style.borderColor = t, e.target.style.boxShadow = "0 0 20px ".concat(t, "40")
                    },
                    onBlur: e => {
                        e.target.style.borderColor = "#374151", e.target.style.boxShadow = "0 0 0 0px transparent"
                    },
                    ...r
                })
            }
            var d = a(29),
                m = a.n(d);
            let x = r.forwardRef((e, t) => {
                let {
                    className: a,
                    min: r = 0,
                    max: l = 100,
                    value: o = 50,
                    onChange: c,
                    color: i = "#8b5cf6",
                    ...d
                } = e;
                return (0, s.jsxs)("div", {
                    className: m().dynamic([
                        ["c7060019baf4ca22", [i, i]]
                    ]) + " w-full",
                    children: [(0, s.jsx)("input", {
                        ref: t,
                        type: "range",
                        min: r,
                        max: l,
                        value: o,
                        onChange: e => {
                            c && c(Number(e.target.value))
                        },
                        style: {
                            background: "linear-gradient(to right, ".concat(i, " 0%, ").concat(i, " ").concat((o - r) / (l - r) * 100, "%, #4b5563 ").concat((o - r) / (l - r) * 100, "%, #4b5563 100%)")
                        },
                        ...d,
                        className: m().dynamic([
                            ["c7060019baf4ca22", [i, i]]
                        ]) + " " + (d && null != d.className && d.className || (0, n.cn)("w-full h-2 rounded-lg appearance-none cursor-pointer", a) || "")
                    }), (0, s.jsx)(m(), {
                        id: "c7060019baf4ca22",
                        dynamic: [i, i],
                        children: 'input[type="range"].__jsx-style-dynamic-selector::-webkit-slider-thumb{-webkit-appearance:none;-moz-appearance:none;-ms-appearance:none;appearance:none;width:20px;height:20px;-webkit-border-radius:50%;-moz-border-radius:50%;border-radius:50%;background:'.concat(i, ';cursor:pointer;-webkit-box-shadow:0 0 10px rgba(139,92,246,.5);-moz-box-shadow:0 0 10px rgba(139,92,246,.5);box-shadow:0 0 10px rgba(139,92,246,.5)}input[type="range"].__jsx-style-dynamic-selector::-moz-range-thumb{width:20px;height:20px;-webkit-border-radius:50%;-moz-border-radius:50%;border-radius:50%;background:').concat(i, ";cursor:pointer;border:none;-webkit-box-shadow:0 0 10px rgba(139,92,246,.5);-moz-box-shadow:0 0 10px rgba(139,92,246,.5);box-shadow:0 0 10px rgba(139,92,246,.5)}")
                    })]
                })
            });

            function u(e) {
                let {
                    min: t,
                    max: a,
                    value: l,
                    onChange: o,
                    color: c,
                    icon: n,
                    name: i
                } = e, [d, m] = (0, r.useState)(!1), u = n && (n.startsWith("http://") || n.startsWith("https://"));
                return (0, s.jsxs)("div", {
                    className: "space-y-2",
                    children: [(0, s.jsxs)("div", {
                        className: "flex items-center justify-between",
                        children: [(0, s.jsxs)("div", {
                            className: "flex items-center gap-3",
                            children: [n && (0, s.jsx)("div", {
                                className: "flex-shrink-0",
                                children: u && !d ? (0, s.jsx)("img", {
                                    src: n,
                                    alt: i,
                                    className: "w-8 h-8 rounded-lg object-cover",
                                    onError: () => m(!0)
                                }) : (0, s.jsx)("span", {
                                    className: "text-2xl",
                                    children: d ? "\uD83D\uDC8E" : n
                                })
                            }), (0, s.jsx)("span", {
                                className: "text-white font-medium",
                                children: i
                            })]
                        }), (0, s.jsx)("span", {
                            className: "text-lg font-bold",
                            style: {
                                color: c
                            },
                            children: l.toLocaleString()
                        })]
                    }), (0, s.jsx)(x, {
                        min: t,
                        max: a,
                        value: l,
                        onChange: o,
                        color: c
                    })]
                })
            }
            x.displayName = "Slider";
            var h = a(6479),
                g = a(2759),
                p = a(5613),
                b = a(3145),
                y = a(5805),
                j = a(6657);
            a(8509);
            var f = a(2599),
                v = a(3548);

            function N(e) {
                let {
                    gameId: t
                } = e, [a, d] = (0, r.useState)(null), [m, x] = (0, r.useState)([]), [N, w] = (0, r.useState)(null), [_, C] = (0, r.useState)(!0), [k, D] = (0, r.useState)("AdBlueMedia"), [S, E] = (0, r.useState)(1), [P, A] = (0, r.useState)(""), [L, M] = (0, r.useState)(null), [O, T] = (0, r.useState)({}), [I, F] = (0, r.useState)(""), [z, X] = (0, r.useState)(!1), [G, R] = (0, r.useState)((0, n.$t)()), [Y, q] = (0, r.useState)(() => Math.floor(142 * Math.random()) + 47), [B, U] = (0, r.useState)(0), [Z, V] = (0, r.useState)(""), [W, J] = (0, r.useState)(!1), [Q, $] = (0, r.useState)(!1), [H, K] = (0, r.useState)("code");
                (0, r.useEffect)(() => {
                    ee(), (0, v.X)(t, "view", "game");
                    let e = setInterval(() => {
                            R(e => Math.max(12, e - Math.floor(2 * Math.random())))
                        }, 5e3),
                        a = setInterval(() => {
                            q(e => Math.max(35, Math.min(250, e + (Math.floor(7 * Math.random()) - 2))))
                        }, 2500);
                    return () => {
                        clearInterval(e), clearInterval(a)
                    }
                }, [t]), (0, r.useEffect)(() => {
                    if (m.length > 0) {
                        let e = {};
                        m.forEach(t => {
                            e[t.id] = t.default
                        }), T(e)
                    }
                }, [m]);
                let ee = async () => {
                        try {
                            let {
                                data: e
                            } = await o.O.from("games").select("*").eq("id", t).single(), {
                                data: a
                            } = await o.O.from("resources").select("*").eq("game_id", t), {
                                data: s
                            } = await o.O.from("delivery_settings").select("*").eq("game_id", t).single(), {
                                data: r
                            } = await o.O.from("global_settings").select("ad_network").eq("id", "global").single();
                            console.log("\uD83C\uDF10 Fetched global settings:", r), d(e), x(a || []), w(s), (null == e ? void 0 : e.active_users) && q(e.active_users), r && (console.log("\uD83C\uDF10 Setting globalAdNetwork to:", r.ad_network), D(r.ad_network))
                        } catch (e) {
                            console.error("Error fetching game data:", e)
                        } finally {
                            C(!1)
                        }
                    },
                    et = async () => {
                        1 === S && P.trim() ? ((0, v.X)(t, "username", "game"), await ea(), (null == N ? void 0 : N.enable_device_selection) ? ((0, v.X)(t, "device", "game"), E(2)) : (M("ios"), (0, v.X)(t, "resources", "game"), E(3))) : 2 === S && L ? (await es(), (0, v.X)(t, "resources", "game"), E(3)) : 3 === S && ((0, v.X)(t, "generating", "game"), await er(), E(4))
                    },
                    ea = async () => {
                        J(!0), U(0);
                        let e = ["Searching for account...", 'Looking up "'.concat(P, '"...'), "Connecting to game servers...", "Verifying account status...", "Account found!"];
                        for (let t = 0; t < e.length; t++) {
                            V(e[t]);
                            let a = (t + 1) / e.length * 100;
                            for (let e = B; e <= a; e += 2) U(e), await new Promise(e => setTimeout(e, 30));
                            await new Promise(e => setTimeout(e, 600))
                        }
                        U(100), await new Promise(e => setTimeout(e, 800)), J(!1)
                    },
                    es = async () => {
                        J(!0), U(0);
                        let e = "ios" === L ? "iOS" : "Android",
                            t = ["Detecting ".concat(e, " device..."), "Establishing secure connection...", "Configuring ".concat(e, " parameters..."), "Optimizing for your device...", "Device verified successfully!"];
                        for (let e = 0; e < t.length; e++) {
                            V(t[e]);
                            let a = (e + 1) / t.length * 100;
                            for (let s = e / t.length * 100; s <= a; s += 2) U(s), await new Promise(e => setTimeout(e, 25));
                            await new Promise(e => setTimeout(e, 700))
                        }
                        U(100), await new Promise(e => setTimeout(e, 600)), J(!1)
                    },
                    er = async () => {
                        J(!0), U(0);
                        let e = ["Initializing resource generator...", "Connecting to game servers...", "Bypassing security protocols...", "Establishing encrypted tunnel..."];
                        for (let t = 0; t < e.length; t++) {
                            V(e[t]);
                            let a = (t + 1) / e.length * 20;
                            for (let s = t / e.length * 20; s <= a; s += 1) U(s), await new Promise(e => setTimeout(e, 40));
                            await new Promise(e => setTimeout(e, 500))
                        }
                        let t = [];
                        m.forEach(e => {
                            let a = O[e.id] || e.default;
                            t.push("Locating ".concat(e.name, " database...")), t.push("Injecting ".concat(a.toLocaleString(), " ").concat(e.name, "...")), t.push("".concat(e.name, " injection successful!"))
                        });
                        let a = 65 / t.length;
                        for (let e = 0; e < t.length; e++) {
                            V(t[e]);
                            let s = 20 + (e + 1) * a;
                            for (let t = 20 + e * a; t <= s; t += 1) U(t), await new Promise(e => setTimeout(e, 35));
                            await new Promise(e => setTimeout(e, 600))
                        }
                        let s = ["Finalizing transaction...", "Clearing traces...", "Generation complete!"];
                        for (let e = 0; e < s.length; e++) {
                            V(s[e]);
                            let t = 85 + (e + 1) / s.length * 15;
                            for (let a = 85 + e / s.length * 15; a <= t; a += 1) U(a), await new Promise(e => setTimeout(e, 30));
                            await new Promise(e => setTimeout(e, 500))
                        }
                        U(100), await new Promise(e => setTimeout(e, 800)), J(!1)
                    };
                return _ ? (0, s.jsx)("div", {
                    className: "min-h-screen flex items-center justify-center",
                    children: (0, s.jsx)("div", {
                        className: "text-white text-xl",
                        children: "Loading..."
                    })
                }) : a ? (0, s.jsxs)("div", {
                    className: "min-h-screen py-8 px-4 bg-cover bg-center bg-no-repeat relative",
                    style: a.background ? {
                        backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.85)), url(".concat(a.background, ")")
                    } : {},
                    children: [(0, s.jsxs)("div", {
                        className: "max-w-2xl mx-auto relative z-10",
                        children: [(0, s.jsxs)(l.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            className: "text-center mb-8",
                            children: [a.logo ? (0, s.jsx)("div", {
                                className: "w-32 h-32 mx-auto rounded-2xl overflow-hidden mb-4 glow",
                                children: (0, s.jsx)(b.default, {
                                    src: a.logo,
                                    alt: a.name,
                                    width: 128,
                                    height: 128,
                                    className: "object-cover"
                                })
                            }) : (0, s.jsx)("div", {
                                className: "w-32 h-32 mx-auto rounded-2xl bg-gray-800 border-4 border-gray-700 flex items-center justify-center mb-4",
                                children: (0, s.jsx)("span", {
                                    className: "text-6xl",
                                    children: "\uD83C\uDFAE"
                                })
                            }), (0, s.jsx)("h1", {
                                className: "text-4xl font-bold text-white mb-2",
                                children: a.name
                            }), (0, s.jsxs)("div", {
                                className: "flex items-center justify-center gap-3 text-gray-400 mb-4",
                                children: [(0, s.jsx)("span", {
                                    children: a.platform
                                }), (0, s.jsx)("span", {
                                    children: "•"
                                }), (0, s.jsx)("span", {
                                    children: a.patch_type
                                })]
                            }), (0, s.jsxs)("div", {
                                className: "flex items-center justify-center gap-6 mb-4",
                                children: [(0, s.jsxs)("div", {
                                    className: "flex items-center gap-2 text-green-500",
                                    children: [(0, s.jsx)(y.Z, {
                                        className: "w-5 h-5"
                                    }), (0, s.jsx)("span", {
                                        className: "font-semibold",
                                        children: Math.floor(Y).toLocaleString()
                                    }), (0, s.jsx)("span", {
                                        className: "text-gray-400 text-sm",
                                        children: "Online"
                                    })]
                                }), (0, s.jsxs)("div", {
                                    className: "px-4 py-2 rounded-lg font-semibold",
                                    style: {
                                        backgroundColor: "".concat(a.primary_color, "30"),
                                        color: a.primary_color
                                    },
                                    children: [G, " Slots Left"]
                                })]
                            }), a.description && (0, s.jsx)("p", {
                                className: "text-gray-400 text-sm max-w-md mx-auto",
                                children: a.description
                            })]
                        }), (0, s.jsxs)(l.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .1
                            },
                            className: "bg-gray-800 border border-gray-700 rounded-2xl p-8 mb-6",
                            children: [1 === S && (0, s.jsx)("div", {
                                className: "space-y-6",
                                children: W ? (0, s.jsxs)("div", {
                                    className: "py-8 space-y-6",
                                    children: [(0, s.jsxs)("div", {
                                        className: "text-center",
                                        children: [(0, s.jsx)("div", {
                                            className: "w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center animate-pulse",
                                            style: {
                                                backgroundColor: "".concat(a.primary_color, "30")
                                            },
                                            children: (0, s.jsx)("span", {
                                                className: "text-3xl",
                                                children: "\uD83D\uDD0D"
                                            })
                                        }), (0, s.jsx)("h3", {
                                            className: "text-xl font-bold text-white mb-2",
                                            children: Z
                                        }), (0, s.jsx)("p", {
                                            className: "text-gray-400 text-sm",
                                            children: "Please wait..."
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "space-y-2",
                                        children: [(0, s.jsx)(g.E, {
                                            value: B,
                                            color: a.primary_color
                                        }), (0, s.jsxs)("p", {
                                            className: "text-sm text-center",
                                            style: {
                                                color: a.primary_color
                                            },
                                            children: [Math.round(B), "%"]
                                        })]
                                    })]
                                }) : (0, s.jsxs)(s.Fragment, {
                                    children: [(0, s.jsxs)("div", {
                                        className: "text-center",
                                        children: [(0, s.jsx)("h2", {
                                            className: "text-2xl font-bold text-white mb-2",
                                            children: (null == N ? void 0 : N.username_label) || "Enter your Username"
                                        }), (0, s.jsx)("p", {
                                            className: "text-gray-400 text-sm",
                                            children: "Enter your in-game username to continue"
                                        })]
                                    }), (0, s.jsx)(i, {
                                        color: a.primary_color,
                                        placeholder: (null == N ? void 0 : N.username_placeholder) || "Your in-game username",
                                        value: P,
                                        onChange: e => A(e.target.value)
                                    }), (0, s.jsx)(c.A, {
                                        color: a.primary_color,
                                        onClick: et,
                                        disabled: !P.trim(),
                                        className: "w-full py-4 text-lg",
                                        children: "Continue"
                                    })]
                                })
                            }), 2 === S && (null == N ? void 0 : N.enable_device_selection) && (0, s.jsx)("div", {
                                className: "space-y-6",
                                children: W ? (0, s.jsxs)("div", {
                                    className: "py-8 space-y-6",
                                    children: [(0, s.jsxs)("div", {
                                        className: "text-center",
                                        children: [(0, s.jsx)("div", {
                                            className: "w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center animate-pulse",
                                            style: {
                                                backgroundColor: "".concat(a.primary_color, "30")
                                            },
                                            children: (0, s.jsx)("span", {
                                                className: "text-3xl",
                                                children: "ios" === L ? "\uD83C\uDF4E" : "\uD83E\uDD16"
                                            })
                                        }), (0, s.jsx)("h3", {
                                            className: "text-xl font-bold text-white mb-2",
                                            children: Z
                                        }), (0, s.jsxs)("p", {
                                            className: "text-gray-400 text-sm",
                                            children: ["Configuring for ", "ios" === L ? "iOS" : "Android", "..."]
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "space-y-2",
                                        children: [(0, s.jsx)(g.E, {
                                            value: B,
                                            color: a.primary_color
                                        }), (0, s.jsxs)("p", {
                                            className: "text-sm text-center",
                                            style: {
                                                color: a.primary_color
                                            },
                                            children: [Math.round(B), "%"]
                                        })]
                                    })]
                                }) : (0, s.jsxs)(s.Fragment, {
                                    children: [(0, s.jsxs)("div", {
                                        className: "text-center mb-4",
                                        children: [(0, s.jsx)("p", {
                                            className: "text-gray-400 text-sm mb-1",
                                            children: "Username"
                                        }), (0, s.jsx)("p", {
                                            className: "text-white font-semibold text-lg",
                                            children: P
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "text-center",
                                        children: [(0, s.jsx)("h2", {
                                            className: "text-2xl font-bold text-white mb-2",
                                            children: "Select Your Platform"
                                        }), (0, s.jsx)("p", {
                                            className: "text-gray-400 text-sm",
                                            children: "Choose your device platform"
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "grid grid-cols-2 gap-4",
                                        children: [(0, s.jsxs)("button", {
                                            onClick: () => M("ios"),
                                            className: "p-8 rounded-xl border-2 transition-all ".concat("ios" === L ? "border-white bg-white/10" : "border-gray-700 hover:border-gray-600"),
                                            style: "ios" === L ? {
                                                borderColor: a.primary_color,
                                                background: "".concat(a.primary_color, "20")
                                            } : {},
                                            children: [(0, s.jsx)(j.Z, {
                                                className: "w-16 h-16 mx-auto mb-3 text-white"
                                            }), (0, s.jsx)("p", {
                                                className: "text-white font-semibold text-lg",
                                                children: "iOS"
                                            })]
                                        }), (0, s.jsxs)("button", {
                                            onClick: () => M("android"),
                                            className: "p-8 rounded-xl border-2 transition-all ".concat("android" === L ? "border-white bg-white/10" : "border-gray-700 hover:border-gray-600"),
                                            style: "android" === L ? {
                                                borderColor: a.primary_color,
                                                background: "".concat(a.primary_color, "20")
                                            } : {},
                                            children: [(0, s.jsx)("svg", {
                                                className: "w-16 h-16 mx-auto mb-3 text-white",
                                                viewBox: "0 0 24 24",
                                                fill: "currentColor",
                                                children: (0, s.jsx)("path", {
                                                    d: "M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4483-.9993.9993-.9993c.5511 0 .9993.4483.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4483.9993.9993 0 .5511-.4483.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1367 1.0989L4.841 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3435-4.1021-2.6892-7.5743-6.1185-9.4396"
                                                })
                                            }), (0, s.jsx)("p", {
                                                className: "text-white font-semibold text-lg",
                                                children: "Android"
                                            })]
                                        })]
                                    }), (0, s.jsx)(c.A, {
                                        color: a.primary_color,
                                        onClick: et,
                                        disabled: !L,
                                        className: "w-full py-4 text-lg",
                                        children: "Continue"
                                    })]
                                })
                            }), 3 === S && (0, s.jsx)("div", {
                                className: "space-y-6",
                                children: W ? (0, s.jsxs)("div", {
                                    className: "py-8 space-y-6",
                                    children: [(0, s.jsxs)("div", {
                                        className: "text-center",
                                        children: [(0, s.jsx)("div", {
                                            className: "w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center",
                                            style: {
                                                backgroundColor: "".concat(a.primary_color, "20"),
                                                boxShadow: "0 0 30px ".concat(a.primary_color, "40")
                                            },
                                            children: (0, s.jsx)("span", {
                                                className: "text-4xl animate-bounce",
                                                children: "\uD83D\uDC8E"
                                            })
                                        }), (0, s.jsx)("h3", {
                                            className: "text-xl font-bold text-white mb-2",
                                            children: Z
                                        }), (0, s.jsxs)("p", {
                                            className: "text-gray-400 text-sm",
                                            children: ["Generating resources for ", (0, s.jsx)("span", {
                                                className: "text-white font-semibold",
                                                children: P
                                            })]
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "space-y-3",
                                        children: [(0, s.jsxs)("div", {
                                            className: "relative",
                                            children: [(0, s.jsx)(g.E, {
                                                value: B,
                                                color: a.primary_color
                                            }), (0, s.jsx)("div", {
                                                className: "absolute inset-0 rounded-full opacity-30 animate-pulse",
                                                style: {
                                                    backgroundColor: a.primary_color
                                                }
                                            })]
                                        }), (0, s.jsxs)("p", {
                                            className: "text-lg font-bold text-center",
                                            style: {
                                                color: a.primary_color
                                            },
                                            children: [Math.round(B), "%"]
                                        })]
                                    }), (0, s.jsx)("div", {
                                        className: "text-center text-gray-500 text-xs",
                                        children: "⚠️ Do not close this page"
                                    })]
                                }) : (0, s.jsxs)(s.Fragment, {
                                    children: [(0, s.jsxs)("div", {
                                        className: "text-center mb-4 pb-4 border-b border-gray-700",
                                        children: [(0, s.jsx)("p", {
                                            className: "text-gray-400 text-sm mb-1",
                                            children: "Generating resources for"
                                        }), (0, s.jsx)("p", {
                                            className: "text-white font-semibold text-lg",
                                            children: P
                                        }), (null == N ? void 0 : N.enable_device_selection) && L && (0, s.jsxs)("p", {
                                            className: "text-gray-500 text-sm capitalize",
                                            children: ["Platform: ", L]
                                        })]
                                    }), (0, s.jsxs)("div", {
                                        className: "text-center",
                                        children: [(0, s.jsx)("h2", {
                                            className: "text-2xl font-bold text-white mb-2",
                                            children: "Select Resources"
                                        }), (0, s.jsx)("p", {
                                            className: "text-gray-400 text-sm",
                                            children: "Adjust the amount for each resource"
                                        })]
                                    }), (0, s.jsx)("div", {
                                        className: "space-y-6",
                                        children: m.map(e => (0, s.jsx)(u, {
                                            name: e.name,
                                            icon: e.icon || void 0,
                                            min: e.min,
                                            max: e.max,
                                            value: O[e.id] || e.default,
                                            onChange: t => T(a => ({ ...a,
                                                [e.id]: t
                                            })),
                                            color: a.primary_color
                                        }, e.id))
                                    }), (0, s.jsx)(c.A, {
                                        color: a.primary_color,
                                        onClick: et,
                                        className: "w-full py-4 text-lg",
                                        children: "\uD83D\uDE80 Generate Resources"
                                    })]
                                })
                            }), 4 === S && N && (0, s.jsx)("div", {
                                className: "space-y-6",
                                children: z ? (0, s.jsxs)(p.bZ, {
                                    className: "bg-green-500/10 border-green-500 text-center",
                                    children: [(0, s.jsx)(p.Cd, {
                                        className: "text-green-500 text-2xl font-bold mb-2",
                                        children: "✅ Success!"
                                    }), (0, s.jsx)(p.X, {
                                        className: "text-white text-lg",
                                        children: N.success_message
                                    })]
                                }) : (0, s.jsxs)("div", {
                                    className: "space-y-6",
                                    children: [N.center_logo_url && (0, s.jsx)("div", {
                                        className: "flex justify-center",
                                        children: (0, s.jsx)(b.default, {
                                            src: N.center_logo_url,
                                            alt: "Logo",
                                            width: 120,
                                            height: 120,
                                            className: "object-contain"
                                        })
                                    }), (0, s.jsx)(p.bZ, {
                                        className: "text-center",
                                        style: {
                                            backgroundColor: N.container_color,
                                            borderColor: N.alert_color,
                                            borderWidth: "2px"
                                        },
                                        children: (0, s.jsxs)("div", {
                                            className: "space-y-4",
                                            children: [N.logo_url && (0, s.jsx)("div", {
                                                className: "flex justify-center",
                                                children: (0, s.jsx)(b.default, {
                                                    src: N.logo_url,
                                                    alt: "Logo",
                                                    width: 60,
                                                    height: 60,
                                                    className: "object-contain"
                                                })
                                            }), (0, s.jsx)(p.Cd, {
                                                className: "text-2xl font-bold",
                                                style: {
                                                    color: N.alert_color
                                                },
                                                children: N.title
                                            }), (0, s.jsx)(p.X, {
                                                className: "text-gray-300 text-base",
                                                children: N.message
                                            })]
                                        })
                                    }), (0, s.jsxs)("div", {
                                        className: "space-y-4",
                                        children: [(0, s.jsxs)("div", {
                                            className: "text-center p-4 rounded-lg border-2",
                                            style: {
                                                backgroundColor: "".concat(a.primary_color, "15"),
                                                borderColor: a.primary_color
                                            },
                                            children: [(0, s.jsx)("p", {
                                                className: "text-lg font-bold mb-1",
                                                style: {
                                                    color: a.primary_color
                                                },
                                                children: "\uD83D\uDD10 VERIFICATION CODE REQUIRED"
                                            }), (0, s.jsx)("p", {
                                                className: "text-gray-400 text-sm",
                                                children: "Generate your unique code to complete the process"
                                            })]
                                        }), (0, s.jsx)(c.A, {
                                            color: a.primary_color,
                                            onClick: () => {
                                                (0, v.X)(t, "locker", "game"), K("code"), $(!0)
                                            },
                                            className: "w-full py-4 text-lg font-bold",
                                            children: "\uD83C\uDF81 Generate Your Code"
                                        }), (0, s.jsxs)("div", {
                                            className: "pt-4 border-t border-gray-700",
                                            children: [(0, s.jsx)("p", {
                                                className: "text-gray-400 text-sm text-center mb-3",
                                                children: "Already have a code? Enter it below:"
                                            }), (0, s.jsx)(i, {
                                                color: a.primary_color,
                                                placeholder: N.verification_placeholder || "Enter your code here",
                                                value: I,
                                                onChange: e => F(e.target.value)
                                            }), (0, s.jsx)(c.A, {
                                                color: a.primary_color,
                                                variant: "outline",
                                                onClick: () => {
                                                    if (null == N ? void 0 : N.code_mode) {
                                                        let e = [];
                                                        if (N.valid_codes) try {
                                                            e = "string" == typeof N.valid_codes ? JSON.parse(N.valid_codes) : N.valid_codes
                                                        } catch (t) {
                                                            e = []
                                                        }
                                                        I && e.includes(I) ? X(!0) : I ? alert("Invalid verification code. Please try again.") : ((0, v.X)(t, "locker", "game"), K("code"), $(!0))
                                                    } else(0, v.X)(t, "locker", "game"), K("device"), $(!0)
                                                },
                                                disabled: !I.trim(),
                                                className: "w-full py-3 mt-3",
                                                children: N.button_text || "Verify Code"
                                            })]
                                        })]
                                    })]
                                })
                            })]
                        }), (0, s.jsxs)(l.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .2
                            },
                            className: "bg-gray-800 border border-gray-700 rounded-2xl p-6",
                            children: [(0, s.jsx)("h3", {
                                className: "text-xl font-bold text-white mb-4 text-center",
                                children: "\uD83D\uDD25 Recent Activity"
                            }), (0, s.jsx)(h.j, {
                                resources: m.map(e => ({
                                    name: e.name,
                                    icon: e.icon || void 0,
                                    min: e.min,
                                    max: e.max
                                })),
                                type: "game"
                            })]
                        })]
                    }), Q && (0, s.jsx)(f.y, {
                        mode: H,
                        gameName: a.name,
                        gameIcon: a.icon,
                        primaryColor: a.primary_color,
                        onUnlock: () => {
                            X(!0), $(!1)
                        },
                        onClose: () => $(!1)
                    })]
                }) : (0, s.jsx)("div", {
                    className: "min-h-screen flex items-center justify-center",
                    children: (0, s.jsx)("div", {
                        className: "text-white text-xl",
                        children: "Game not found"
                    })
                })
            }
        },
        8509: function(e, t, a) {
            "use strict";

            function s(e, t) {
                let a = t.replace(/\s+/g, "");
                return "AdBlueMedia" === e ? {
                    codeGenerationLink: "https://vrfget.com/84e1cd7?s1=YE".concat(a),
                    verificationLink: "https://vrfget.com/b1f39a5?s1=YE".concat(a)
                } : {
                    codeGenerationLink: "https://devicechecky.com/cl/i/6dw8nv?affsub4=YE".concat(a.toLowerCase()),
                    verificationLink: "https://devicechecky.com/cl/i/dv852w?affsub4=YE".concat(a.toLowerCase())
                }
            }
            a.d(t, {
                v: function() {
                    return s
                }
            })
        }
    },
    function(e) {
        e.O(0, [137, 521, 145, 570, 29, 686, 971, 117, 744], function() {
            return e(e.s = 652)
        }), _N_E = e.O()
    }
]);
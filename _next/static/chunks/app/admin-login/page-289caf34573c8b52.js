(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [531], {
        8998: function(e, n, r) {
            Promise.resolve().then(r.bind(r, 5429))
        },
        5429: function(e, n, r) {
            "use strict";
            r.r(n), r.d(n, {
                default: function() {
                    return u
                },
                dynamic: function() {
                    return c
                }
            });
            var t = r(7437),
                o = r(2265),
                a = r(9376),
                i = r(521),
                l = r(2869),
                d = r(5186),
                s = r(6070);
            let c = "force-dynamic";

            function u() {
                let e = (0, a.useRouter)(),
                    [n, r] = (0, o.useState)("");
                return (0, t.jsx)("div", {
                    className: "min-h-screen flex items-center justify-center p-4",
                    children: (0, t.jsx)(i.E.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        className: "w-full max-w-md",
                        children: (0, t.jsxs)(s.Zb, {
                            className: "bg-gray-800 border-gray-700",
                            children: [(0, t.jsxs)(s.Ol, {
                                children: [(0, t.jsx)(s.ll, {
                                    className: "text-2xl text-white",
                                    children: "Admin Login"
                                }), (0, t.jsx)(s.SZ, {
                                    className: "text-gray-400",
                                    children: "Enter your credentials to access the admin panel"
                                })]
                            }), (0, t.jsx)(s.aY, {
                                children: (0, t.jsxs)("form", {
                                    onSubmit: t => {
                                        t.preventDefault(), "Volimravebrate99+" === n ? (sessionStorage.setItem("admin_authenticated", "true"), e.push("/admin")) : (alert("Incorrect password. Access denied."), r(""))
                                    },
                                    className: "space-y-4",
                                    children: [(0, t.jsxs)("div", {
                                        children: [(0, t.jsx)("label", {
                                            className: "text-sm text-gray-400 mb-2 block",
                                            children: "Password"
                                        }), (0, t.jsx)(d.I, {
                                            type: "password",
                                            value: n,
                                            onChange: e => r(e.target.value),
                                            className: "bg-gray-900 border-gray-700 text-white",
                                            placeholder: "Enter admin password"
                                        })]
                                    }), (0, t.jsx)(l.z, {
                                        type: "submit",
                                        className: "w-full bg-purple-600 hover:bg-purple-700",
                                        children: "Login"
                                    })]
                                })
                            })]
                        })
                    })
                })
            }
        },
        2869: function(e, n, r) {
            "use strict";
            r.d(n, {
                z: function() {
                    return d
                }
            });
            var t = r(7437),
                o = r(2265),
                a = r(535),
                i = r(4508);
            let l = (0, a.j)("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", {
                    variants: {
                        variant: {
                            default: "bg-primary text-primary-foreground hover:bg-primary/90",
                            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
                            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                            ghost: "hover:bg-accent hover:text-accent-foreground",
                            link: "text-primary underline-offset-4 hover:underline"
                        },
                        size: {
                            default: "h-10 px-4 py-2",
                            sm: "h-9 rounded-md px-3",
                            lg: "h-11 rounded-md px-8",
                            icon: "h-10 w-10"
                        }
                    },
                    defaultVariants: {
                        variant: "default",
                        size: "default"
                    }
                }),
                d = o.forwardRef((e, n) => {
                    let {
                        className: r,
                        variant: o,
                        size: a,
                        ...d
                    } = e;
                    return (0, t.jsx)("button", {
                        className: (0, i.cn)(l({
                            variant: o,
                            size: a,
                            className: r
                        })),
                        ref: n,
                        ...d
                    })
                });
            d.displayName = "Button"
        },
        6070: function(e, n, r) {
            "use strict";
            r.d(n, {
                Ol: function() {
                    return l
                },
                SZ: function() {
                    return s
                },
                Zb: function() {
                    return i
                },
                aY: function() {
                    return c
                },
                ll: function() {
                    return d
                }
            });
            var t = r(7437),
                o = r(2265),
                a = r(4508);
            let i = o.forwardRef((e, n) => {
                let {
                    className: r,
                    ...o
                } = e;
                return (0, t.jsx)("div", {
                    ref: n,
                    className: (0, a.cn)("rounded-lg border bg-card text-card-foreground shadow-sm", r),
                    ...o
                })
            });
            i.displayName = "Card";
            let l = o.forwardRef((e, n) => {
                let {
                    className: r,
                    ...o
                } = e;
                return (0, t.jsx)("div", {
                    ref: n,
                    className: (0, a.cn)("flex flex-col space-y-1.5 p-6", r),
                    ...o
                })
            });
            l.displayName = "CardHeader";
            let d = o.forwardRef((e, n) => {
                let {
                    className: r,
                    ...o
                } = e;
                return (0, t.jsx)("h3", {
                    ref: n,
                    className: (0, a.cn)("text-2xl font-semibold leading-none tracking-tight", r),
                    ...o
                })
            });
            d.displayName = "CardTitle";
            let s = o.forwardRef((e, n) => {
                let {
                    className: r,
                    ...o
                } = e;
                return (0, t.jsx)("p", {
                    ref: n,
                    className: (0, a.cn)("text-sm text-muted-foreground", r),
                    ...o
                })
            });
            s.displayName = "CardDescription";
            let c = o.forwardRef((e, n) => {
                let {
                    className: r,
                    ...o
                } = e;
                return (0, t.jsx)("div", {
                    ref: n,
                    className: (0, a.cn)("p-6 pt-0", r),
                    ...o
                })
            });
            c.displayName = "CardContent", o.forwardRef((e, n) => {
                let {
                    className: r,
                    ...o
                } = e;
                return (0, t.jsx)("div", {
                    ref: n,
                    className: (0, a.cn)("flex items-center p-6 pt-0", r),
                    ...o
                })
            }).displayName = "CardFooter"
        },
        5186: function(e, n, r) {
            "use strict";
            r.d(n, {
                I: function() {
                    return i
                }
            });
            var t = r(7437),
                o = r(2265),
                a = r(4508);
            let i = o.forwardRef((e, n) => {
                let {
                    className: r,
                    type: o,
                    ...i
                } = e;
                return (0, t.jsx)("input", {
                    type: o,
                    className: (0, a.cn)("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", r),
                    ref: n,
                    ...i
                })
            });
            i.displayName = "Input"
        },
        4508: function(e, n, r) {
            "use strict";
            r.d(n, {
                $t: function() {
                    return s
                },
                Tf: function() {
                    return l
                },
                Uc: function() {
                    return d
                },
                cn: function() {
                    return a
                },
                uI: function() {
                    return i
                }
            });
            var t = r(1994),
                o = r(3335);

            function a() {
                for (var e = arguments.length, n = Array(e), r = 0; r < e; r++) n[r] = arguments[r];
                return (0, o.m6)((0, t.W)(n))
            }

            function i(e) {
                let n = function(e) {
                    let n = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
                    return n ? {
                        r: parseInt(n[1], 16),
                        g: parseInt(n[2], 16),
                        b: parseInt(n[3], 16)
                    } : null
                }(e);
                return n ? "linear-gradient(to right, rgba(".concat(n.r, ", ").concat(n.g, ", ").concat(n.b, ", 0.6), rgba(").concat(n.r, ", ").concat(n.g, ", ").concat(n.b, ", 0.9))") : "linear-gradient(to right, ".concat(e, ", ").concat(e, ")")
            }

            function l() {
                let e = ["Epic", "Pro", "Mega", "Super", "Ultra", "Master", "Elite", "Legend", "King", "Queen"],
                    n = ["Gamer", "Player", "Warrior", "Hunter", "Knight", "Dragon", "Phoenix", "Wolf", "Tiger", "Lion"];
                return "".concat(e[Math.floor(Math.random() * e.length)]).concat(n[Math.floor(Math.random() * n.length)]).concat(Math.floor(9999 * Math.random()))
            }

            function d() {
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

            function s() {
                return Math.floor(9 * Math.random()) + 12
            }
        },
        9376: function(e, n, r) {
            "use strict";
            var t = r(5475);
            r.o(t, "useParams") && r.d(n, {
                useParams: function() {
                    return t.useParams
                }
            }), r.o(t, "usePathname") && r.d(n, {
                usePathname: function() {
                    return t.usePathname
                }
            }), r.o(t, "useRouter") && r.d(n, {
                useRouter: function() {
                    return t.useRouter
                }
            })
        },
        535: function(e, n, r) {
            "use strict";
            r.d(n, {
                j: function() {
                    return i
                }
            });
            var t = r(1994);
            let o = e => "boolean" == typeof e ? `${e}` : 0 === e ? "0" : e,
                a = t.W,
                i = (e, n) => r => {
                    var t;
                    if ((null == n ? void 0 : n.variants) == null) return a(e, null == r ? void 0 : r.class, null == r ? void 0 : r.className);
                    let {
                        variants: i,
                        defaultVariants: l
                    } = n, d = Object.keys(i).map(e => {
                        let n = null == r ? void 0 : r[e],
                            t = null == l ? void 0 : l[e];
                        if (null === n) return null;
                        let a = o(n) || o(t);
                        return i[e][a]
                    }), s = r && Object.entries(r).reduce((e, n) => {
                        let [r, t] = n;
                        return void 0 === t || (e[r] = t), e
                    }, {});
                    return a(e, d, null == n ? void 0 : null === (t = n.compoundVariants) || void 0 === t ? void 0 : t.reduce((e, n) => {
                        let {
                            class: r,
                            className: t,
                            ...o
                        } = n;
                        return Object.entries(o).every(e => {
                            let [n, r] = e;
                            return Array.isArray(r) ? r.includes({ ...l,
                                ...s
                            }[n]) : ({ ...l,
                                ...s
                            })[n] === r
                        }) ? [...e, r, t] : e
                    }, []), null == r ? void 0 : r.class, null == r ? void 0 : r.className)
                }
        }
    },
    function(e) {
        e.O(0, [137, 521, 971, 117, 744], function() {
            return e(e.s = 8998)
        }), _N_E = e.O()
    }
]);
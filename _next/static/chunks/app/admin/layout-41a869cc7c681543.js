(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [91], {
        8952: function(e, n, t) {
            Promise.resolve().then(t.bind(t, 5288))
        },
        5288: function(e, n, t) {
            "use strict";
            t.r(n), t.d(n, {
                default: function() {
                    return y
                }
            });
            var a = t(7437),
                r = t(2265),
                o = t(9376),
                i = t(7648),
                l = t(3145),
                c = t(9763);
            let s = (0, c.Z)("Home", [
                ["path", {
                    d: "m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
                    key: "y5dka4"
                }],
                ["polyline", {
                    points: "9 22 9 12 15 12 15 22",
                    key: "e2us08"
                }]
            ]);
            var d = t(2151),
                f = t(3388),
                m = t(8728);
            let u = (0, c.Z)("LogOut", [
                ["path", {
                    d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
                    key: "1uf3rs"
                }],
                ["polyline", {
                    points: "16 17 21 12 16 7",
                    key: "1gabdz"
                }],
                ["line", {
                    x1: "21",
                    x2: "9",
                    y1: "12",
                    y2: "12",
                    key: "1uyos4"
                }]
            ]);
            var g = t(4508);
            let h = [{
                href: "/admin",
                label: "Dashboard",
                icon: s
            }, {
                href: "/admin/games",
                label: "Games",
                icon: d.Z
            }, {
                href: "/admin/apps",
                label: "Apps",
                icon: f.Z
            }, {
                href: "/admin/settings",
                label: "Settings",
                icon: m.Z
            }];

            function x() {
                let e = (0, o.usePathname)(),
                    n = (0, o.useRouter)();
                return (0, a.jsx)("nav", {
                    className: "bg-gray-800 border-b border-gray-700",
                    children: (0, a.jsx)("div", {
                        className: "container mx-auto px-4",
                        children: (0, a.jsxs)("div", {
                            className: "flex items-center justify-between h-16",
                            children: [(0, a.jsxs)(i.default, {
                                href: "/admin",
                                className: "flex items-center gap-2",
                                children: [(0, a.jsx)("div", {
                                    className: "w-8 h-8 relative",
                                    children: (0, a.jsx)(l.default, {
                                        src: "/logo.png",
                                        alt: "Logo",
                                        width: 32,
                                        height: 32,
                                        className: "object-contain"
                                    })
                                }), (0, a.jsx)("span", {
                                    className: "text-white font-bold text-lg",
                                    children: "Admin Panel"
                                })]
                            }), (0, a.jsx)("div", {
                                className: "flex gap-1",
                                children: h.map(n => {
                                    let t = n.icon,
                                        r = e === n.href || (null == e ? void 0 : e.startsWith(n.href + "/"));
                                    return (0, a.jsxs)(i.default, {
                                        href: n.href,
                                        className: (0, g.cn)("flex items-center gap-2 px-4 py-2 rounded-lg transition-colors", r ? "bg-purple-600 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white"),
                                        children: [(0, a.jsx)(t, {
                                            className: "w-4 h-4"
                                        }), (0, a.jsx)("span", {
                                            className: "hidden md:inline",
                                            children: n.label
                                        })]
                                    }, n.href)
                                })
                            }), (0, a.jsxs)("div", {
                                className: "flex items-center gap-4",
                                children: [(0, a.jsx)(i.default, {
                                    href: "/",
                                    className: "text-gray-300 hover:text-white transition-colors text-sm",
                                    children: "View Site →"
                                }), (0, a.jsxs)("button", {
                                    onClick: () => {
                                        sessionStorage.removeItem("admin_authenticated"), n.push("/admin-login")
                                    },
                                    className: "flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition-colors text-sm",
                                    children: [(0, a.jsx)(u, {
                                        className: "w-4 h-4"
                                    }), (0, a.jsx)("span", {
                                        className: "hidden md:inline",
                                        children: "Logout"
                                    })]
                                })]
                            })]
                        })
                    })
                })
            }

            function y(e) {
                let {
                    children: n
                } = e, t = (0, o.useRouter)(), i = (0, o.usePathname)();
                return (0, r.useEffect)(() => {
                    sessionStorage.getItem("admin_authenticated") || t.push("/admin-login")
                }, [t, i]), (0, a.jsxs)("div", {
                    children: [(0, a.jsx)(x, {}), n]
                })
            }
        },
        4508: function(e, n, t) {
            "use strict";
            t.d(n, {
                $t: function() {
                    return s
                },
                Tf: function() {
                    return l
                },
                Uc: function() {
                    return c
                },
                cn: function() {
                    return o
                },
                uI: function() {
                    return i
                }
            });
            var a = t(1994),
                r = t(3335);

            function o() {
                for (var e = arguments.length, n = Array(e), t = 0; t < e; t++) n[t] = arguments[t];
                return (0, r.m6)((0, a.W)(n))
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

            function c() {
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
        2151: function(e, n, t) {
            "use strict";
            t.d(n, {
                Z: function() {
                    return a
                }
            });
            let a = (0, t(9763).Z)("Gamepad", [
                ["line", {
                    x1: "6",
                    x2: "10",
                    y1: "12",
                    y2: "12",
                    key: "161bw2"
                }],
                ["line", {
                    x1: "8",
                    x2: "8",
                    y1: "10",
                    y2: "14",
                    key: "1i6ji0"
                }],
                ["line", {
                    x1: "15",
                    x2: "15.01",
                    y1: "13",
                    y2: "13",
                    key: "dqpgro"
                }],
                ["line", {
                    x1: "18",
                    x2: "18.01",
                    y1: "11",
                    y2: "11",
                    key: "meh2c"
                }],
                ["rect", {
                    width: "20",
                    height: "12",
                    x: "2",
                    y: "6",
                    rx: "2",
                    key: "9lu3g6"
                }]
            ])
        },
        8728: function(e, n, t) {
            "use strict";
            t.d(n, {
                Z: function() {
                    return a
                }
            });
            let a = (0, t(9763).Z)("Settings", [
                ["path", {
                    d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
                    key: "1qme2f"
                }],
                ["circle", {
                    cx: "12",
                    cy: "12",
                    r: "3",
                    key: "1v7zrd"
                }]
            ])
        },
        3388: function(e, n, t) {
            "use strict";
            t.d(n, {
                Z: function() {
                    return a
                }
            });
            let a = (0, t(9763).Z)("Smartphone", [
                ["rect", {
                    width: "14",
                    height: "20",
                    x: "5",
                    y: "2",
                    rx: "2",
                    ry: "2",
                    key: "1yt0o3"
                }],
                ["path", {
                    d: "M12 18h.01",
                    key: "mhygvu"
                }]
            ])
        },
        9376: function(e, n, t) {
            "use strict";
            var a = t(5475);
            t.o(a, "useParams") && t.d(n, {
                useParams: function() {
                    return a.useParams
                }
            }), t.o(a, "usePathname") && t.d(n, {
                usePathname: function() {
                    return a.usePathname
                }
            }), t.o(a, "useRouter") && t.d(n, {
                useRouter: function() {
                    return a.useRouter
                }
            })
        }
    },
    function(e) {
        e.O(0, [137, 451, 145, 971, 117, 744], function() {
            return e(e.s = 8952)
        }), _N_E = e.O()
    }
]);
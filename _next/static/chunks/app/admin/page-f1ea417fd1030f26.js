(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3], {
        3157: function(e, a, s) {
            Promise.resolve().then(s.bind(s, 9725))
        },
        9725: function(e, a, s) {
            "use strict";
            s.r(a), s.d(a, {
                default: function() {
                    return f
                },
                dynamic: function() {
                    return j
                }
            });
            var t = s(7437),
                l = s(2265),
                i = s(521),
                r = s(7648),
                c = s(2141),
                n = s(6070),
                d = s(2869),
                m = s(5974),
                o = s(2151),
                x = s(3388),
                h = s(8728),
                y = s(9397),
                u = s(3145);
            let j = "force-dynamic";

            function f() {
                let [e, a] = (0, l.useState)([]), [s, j] = (0, l.useState)([]), [f, g] = (0, l.useState)(0), [p, N] = (0, l.useState)(0);
                (0, l.useEffect)(() => {
                    b()
                }, []);
                let b = async () => {
                    let {
                        data: e,
                        count: s
                    } = await c.O.from("games").select("*", {
                        count: "exact"
                    }).order("created_at", {
                        ascending: !1
                    }).limit(5), {
                        data: t,
                        count: l
                    } = await c.O.from("apps").select("*", {
                        count: "exact"
                    }).order("created_at", {
                        ascending: !1
                    }).limit(5);
                    a(e || []), j(t || []), g(s || 0), N(l || 0)
                };
                return (0, t.jsx)("div", {
                    className: "min-h-screen p-8",
                    children: (0, t.jsxs)("div", {
                        className: "container mx-auto max-w-7xl",
                        children: [(0, t.jsxs)(i.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            className: "mb-8",
                            children: [(0, t.jsx)("h1", {
                                className: "text-4xl font-bold text-white mb-2",
                                children: "Admin Dashboard"
                            }), (0, t.jsx)("p", {
                                className: "text-gray-400",
                                children: "Manage your games, apps, and settings"
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-8",
                            children: [(0, t.jsx)(i.E.div, {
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
                                children: (0, t.jsxs)(n.Zb, {
                                    className: "bg-gray-800 border-gray-700",
                                    children: [(0, t.jsxs)(n.Ol, {
                                        className: "flex flex-row items-center justify-between pb-2",
                                        children: [(0, t.jsx)(n.ll, {
                                            className: "text-sm font-medium text-gray-400",
                                            children: "Total Games"
                                        }), (0, t.jsx)(o.Z, {
                                            className: "h-4 w-4 text-purple-500"
                                        })]
                                    }), (0, t.jsx)(n.aY, {
                                        children: (0, t.jsx)("div", {
                                            className: "text-2xl font-bold text-white",
                                            children: f
                                        })
                                    })]
                                })
                            }), (0, t.jsx)(i.E.div, {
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
                                children: (0, t.jsxs)(n.Zb, {
                                    className: "bg-gray-800 border-gray-700",
                                    children: [(0, t.jsxs)(n.Ol, {
                                        className: "flex flex-row items-center justify-between pb-2",
                                        children: [(0, t.jsx)(n.ll, {
                                            className: "text-sm font-medium text-gray-400",
                                            children: "Total Apps"
                                        }), (0, t.jsx)(x.Z, {
                                            className: "h-4 w-4 text-cyan-500"
                                        })]
                                    }), (0, t.jsx)(n.aY, {
                                        children: (0, t.jsx)("div", {
                                            className: "text-2xl font-bold text-white",
                                            children: p
                                        })
                                    })]
                                })
                            }), (0, t.jsx)(i.E.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: .3
                                },
                                children: (0, t.jsxs)(n.Zb, {
                                    className: "bg-gray-800 border-gray-700",
                                    children: [(0, t.jsxs)(n.Ol, {
                                        className: "flex flex-row items-center justify-between pb-2",
                                        children: [(0, t.jsx)(n.ll, {
                                            className: "text-sm font-medium text-gray-400",
                                            children: "Quick Actions"
                                        }), (0, t.jsx)(h.Z, {
                                            className: "h-4 w-4 text-green-500"
                                        })]
                                    }), (0, t.jsxs)(n.aY, {
                                        className: "space-y-2",
                                        children: [(0, t.jsx)(r.default, {
                                            href: "/admin/games/new",
                                            children: (0, t.jsxs)(d.z, {
                                                size: "sm",
                                                className: "w-full bg-purple-600 hover:bg-purple-700",
                                                children: [(0, t.jsx)(y.Z, {
                                                    className: "w-4 h-4 mr-2"
                                                }), "Add Game"]
                                            })
                                        }), (0, t.jsx)(r.default, {
                                            href: "/admin/apps/new",
                                            children: (0, t.jsxs)(d.z, {
                                                size: "sm",
                                                className: "w-full bg-cyan-600 hover:bg-cyan-700",
                                                children: [(0, t.jsx)(y.Z, {
                                                    className: "w-4 h-4 mr-2"
                                                }), "Add App"]
                                            })
                                        })]
                                    })]
                                })
                            })]
                        }), (0, t.jsx)(i.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .4
                            },
                            className: "mb-8",
                            children: (0, t.jsxs)(n.Zb, {
                                className: "bg-gray-800 border-gray-700",
                                children: [(0, t.jsx)(n.Ol, {
                                    children: (0, t.jsxs)("div", {
                                        className: "flex items-center justify-between",
                                        children: [(0, t.jsxs)("div", {
                                            children: [(0, t.jsx)(n.ll, {
                                                className: "text-white",
                                                children: "Recent Games"
                                            }), (0, t.jsx)(n.SZ, {
                                                className: "text-gray-400",
                                                children: "Latest 5 games added to the platform"
                                            })]
                                        }), (0, t.jsx)(r.default, {
                                            href: "/admin/games",
                                            children: (0, t.jsx)(d.z, {
                                                variant: "outline",
                                                size: "sm",
                                                className: "border-gray-700 text-gray-300",
                                                children: "View All"
                                            })
                                        })]
                                    })
                                }), (0, t.jsx)(n.aY, {
                                    children: (0, t.jsx)("div", {
                                        className: "space-y-4",
                                        children: e.map(e => (0, t.jsxs)(r.default, {
                                            href: "/admin/games/".concat(e.id),
                                            className: "flex items-center gap-4 p-3 rounded-lg hover:bg-gray-700 transition-colors",
                                            children: [e.icon ? (0, t.jsx)("div", {
                                                className: "w-12 h-12 rounded-lg overflow-hidden",
                                                children: (0, t.jsx)(u.default, {
                                                    src: e.icon,
                                                    alt: e.name,
                                                    width: 48,
                                                    height: 48,
                                                    className: "object-cover"
                                                })
                                            }) : (0, t.jsx)("div", {
                                                className: "w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center",
                                                children: "\uD83C\uDFAE"
                                            }), (0, t.jsxs)("div", {
                                                className: "flex-1",
                                                children: [(0, t.jsx)("h3", {
                                                    className: "text-white font-semibold",
                                                    children: e.name
                                                }), (0, t.jsx)("p", {
                                                    className: "text-sm text-gray-400",
                                                    children: e.platform
                                                })]
                                            }), (0, t.jsx)(m.C, {
                                                style: {
                                                    backgroundColor: "".concat(e.primary_color, "40"),
                                                    color: e.primary_color
                                                },
                                                children: e.id
                                            })]
                                        }, e.id))
                                    })
                                })]
                            })
                        }), (0, t.jsx)(i.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .5
                            },
                            children: (0, t.jsxs)(n.Zb, {
                                className: "bg-gray-800 border-gray-700",
                                children: [(0, t.jsx)(n.Ol, {
                                    children: (0, t.jsxs)("div", {
                                        className: "flex items-center justify-between",
                                        children: [(0, t.jsxs)("div", {
                                            children: [(0, t.jsx)(n.ll, {
                                                className: "text-white",
                                                children: "Recent Apps"
                                            }), (0, t.jsx)(n.SZ, {
                                                className: "text-gray-400",
                                                children: "Latest 5 apps added to the platform"
                                            })]
                                        }), (0, t.jsx)(r.default, {
                                            href: "/admin/apps",
                                            children: (0, t.jsx)(d.z, {
                                                variant: "outline",
                                                size: "sm",
                                                className: "border-gray-700 text-gray-300",
                                                children: "View All"
                                            })
                                        })]
                                    })
                                }), (0, t.jsx)(n.aY, {
                                    children: (0, t.jsx)("div", {
                                        className: "space-y-4",
                                        children: s.map(e => (0, t.jsxs)(r.default, {
                                            href: "/admin/apps/".concat(e.id),
                                            className: "flex items-center gap-4 p-3 rounded-lg hover:bg-gray-700 transition-colors",
                                            children: [e.icon ? (0, t.jsx)("div", {
                                                className: "w-12 h-12 rounded-lg overflow-hidden",
                                                children: (0, t.jsx)(u.default, {
                                                    src: e.icon,
                                                    alt: e.name,
                                                    width: 48,
                                                    height: 48,
                                                    className: "object-cover"
                                                })
                                            }) : (0, t.jsx)("div", {
                                                className: "w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center",
                                                children: "\uD83D\uDCF1"
                                            }), (0, t.jsxs)("div", {
                                                className: "flex-1",
                                                children: [(0, t.jsx)("h3", {
                                                    className: "text-white font-semibold",
                                                    children: e.name
                                                }), (0, t.jsx)("p", {
                                                    className: "text-sm text-gray-400",
                                                    children: e.platform
                                                })]
                                            }), (0, t.jsx)(m.C, {
                                                style: {
                                                    backgroundColor: "".concat(e.primary_color, "40"),
                                                    color: e.primary_color
                                                },
                                                children: e.id
                                            })]
                                        }, e.id))
                                    })
                                })]
                            })
                        })]
                    })
                })
            }
        },
        2151: function(e, a, s) {
            "use strict";
            s.d(a, {
                Z: function() {
                    return t
                }
            });
            let t = (0, s(9763).Z)("Gamepad", [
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
        9397: function(e, a, s) {
            "use strict";
            s.d(a, {
                Z: function() {
                    return t
                }
            });
            let t = (0, s(9763).Z)("Plus", [
                ["path", {
                    d: "M5 12h14",
                    key: "1ays0h"
                }],
                ["path", {
                    d: "M12 5v14",
                    key: "s699le"
                }]
            ])
        },
        8728: function(e, a, s) {
            "use strict";
            s.d(a, {
                Z: function() {
                    return t
                }
            });
            let t = (0, s(9763).Z)("Settings", [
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
        3388: function(e, a, s) {
            "use strict";
            s.d(a, {
                Z: function() {
                    return t
                }
            });
            let t = (0, s(9763).Z)("Smartphone", [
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
        }
    },
    function(e) {
        e.O(0, [137, 521, 451, 145, 526, 971, 117, 744], function() {
            return e(e.s = 3157)
        }), _N_E = e.O()
    }
]);
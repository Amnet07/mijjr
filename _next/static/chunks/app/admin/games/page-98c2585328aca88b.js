(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [508], {
        8393: function(e, s, a) {
            Promise.resolve().then(a.bind(a, 1142))
        },
        1142: function(e, s, a) {
            "use strict";
            a.r(s), a.d(s, {
                default: function() {
                    return g
                },
                dynamic: function() {
                    return f
                }
            });
            var t = a(7437),
                l = a(2265),
                r = a(521),
                i = a(7648),
                n = a(2141),
                c = a(6070),
                d = a(2869),
                m = a(5974),
                o = a(9397),
                h = a(5868),
                x = a(7413),
                u = a(3145);
            let f = "force-dynamic";

            function g() {
                let [e, s] = (0, l.useState)([]);
                (0, l.useEffect)(() => {
                    a()
                }, []);
                let a = async () => {
                        let {
                            data: e
                        } = await n.O.from("games").select("*").order("created_at", {
                            ascending: !1
                        });
                        s(e || [])
                    },
                    f = async e => {
                        confirm("Are you sure you want to delete this game?") && (await n.O.from("games").delete().eq("id", e), a())
                    };
                return (0, t.jsx)("div", {
                    className: "min-h-screen p-8",
                    children: (0, t.jsxs)("div", {
                        className: "container mx-auto max-w-7xl",
                        children: [(0, t.jsx)(r.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            className: "mb-8",
                            children: (0, t.jsxs)("div", {
                                className: "flex items-center justify-between",
                                children: [(0, t.jsxs)("div", {
                                    children: [(0, t.jsx)("h1", {
                                        className: "text-4xl font-bold text-white mb-2",
                                        children: "Games Management"
                                    }), (0, t.jsx)("p", {
                                        className: "text-gray-400",
                                        children: "Manage all games on the platform"
                                    })]
                                }), (0, t.jsx)(i.default, {
                                    href: "/admin/games/new",
                                    children: (0, t.jsxs)(d.z, {
                                        className: "bg-purple-600 hover:bg-purple-700",
                                        children: [(0, t.jsx)(o.Z, {
                                            className: "w-4 h-4 mr-2"
                                        }), "Add New Game"]
                                    })
                                })]
                            })
                        }), (0, t.jsx)("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
                            children: e.map((e, s) => (0, t.jsx)(r.E.div, {
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: .05 * s
                                },
                                children: (0, t.jsx)(c.Zb, {
                                    className: "bg-gray-800 border-gray-700 overflow-hidden hover:border-purple-500 transition-colors",
                                    children: (0, t.jsxs)(c.aY, {
                                        className: "p-6",
                                        children: [(0, t.jsxs)("div", {
                                            className: "flex items-start gap-4 mb-4",
                                            children: [e.icon ? (0, t.jsx)("div", {
                                                className: "w-16 h-16 rounded-lg overflow-hidden",
                                                children: (0, t.jsx)(u.default, {
                                                    src: e.icon,
                                                    alt: e.name,
                                                    width: 64,
                                                    height: 64,
                                                    className: "object-cover"
                                                })
                                            }) : (0, t.jsx)("div", {
                                                className: "w-16 h-16 rounded-lg bg-gray-700 flex items-center justify-center text-2xl",
                                                children: "\uD83C\uDFAE"
                                            }), (0, t.jsxs)("div", {
                                                className: "flex-1",
                                                children: [(0, t.jsx)("h3", {
                                                    className: "text-lg font-bold text-white mb-1",
                                                    children: e.name
                                                }), (0, t.jsxs)("div", {
                                                    className: "flex gap-2",
                                                    children: [(0, t.jsx)(m.C, {
                                                        variant: "outline",
                                                        className: "text-xs",
                                                        children: e.platform
                                                    }), (0, t.jsx)(m.C, {
                                                        variant: "outline",
                                                        className: "text-xs",
                                                        children: e.patch_type
                                                    })]
                                                })]
                                            })]
                                        }), (0, t.jsx)("div", {
                                            className: "h-2 rounded-full mb-4",
                                            style: {
                                                backgroundColor: e.primary_color
                                            }
                                        }), (0, t.jsxs)("div", {
                                            className: "flex gap-2",
                                            children: [(0, t.jsx)(i.default, {
                                                href: "/admin/games/".concat(e.id),
                                                className: "flex-1",
                                                children: (0, t.jsxs)(d.z, {
                                                    size: "sm",
                                                    variant: "outline",
                                                    className: "w-full border-gray-700 text-gray-300",
                                                    children: [(0, t.jsx)(h.Z, {
                                                        className: "w-4 h-4 mr-2"
                                                    }), "Edit"]
                                                })
                                            }), (0, t.jsx)(d.z, {
                                                size: "sm",
                                                variant: "outline",
                                                onClick: () => f(e.id),
                                                className: "border-red-700 text-red-500 hover:bg-red-500/10",
                                                children: (0, t.jsx)(x.Z, {
                                                    className: "w-4 h-4"
                                                })
                                            })]
                                        })]
                                    })
                                })
                            }, e.id))
                        }), 0 === e.length && (0, t.jsxs)("div", {
                            className: "text-center py-20",
                            children: [(0, t.jsx)("p", {
                                className: "text-gray-400 text-lg mb-4",
                                children: "No games found"
                            }), (0, t.jsx)(i.default, {
                                href: "/admin/games/new",
                                children: (0, t.jsxs)(d.z, {
                                    className: "bg-purple-600 hover:bg-purple-700",
                                    children: [(0, t.jsx)(o.Z, {
                                        className: "w-4 h-4 mr-2"
                                    }), "Add Your First Game"]
                                })
                            })]
                        })]
                    })
                })
            }
        },
        9397: function(e, s, a) {
            "use strict";
            a.d(s, {
                Z: function() {
                    return t
                }
            });
            let t = (0, a(9763).Z)("Plus", [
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
        5868: function(e, s, a) {
            "use strict";
            a.d(s, {
                Z: function() {
                    return t
                }
            });
            let t = (0, a(9763).Z)("SquarePen", [
                ["path", {
                    d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",
                    key: "1m0v6g"
                }],
                ["path", {
                    d: "M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z",
                    key: "1lpok0"
                }]
            ])
        },
        7413: function(e, s, a) {
            "use strict";
            a.d(s, {
                Z: function() {
                    return t
                }
            });
            let t = (0, a(9763).Z)("Trash", [
                ["path", {
                    d: "M3 6h18",
                    key: "d0wm0j"
                }],
                ["path", {
                    d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",
                    key: "4alrt4"
                }],
                ["path", {
                    d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",
                    key: "v07s0e"
                }]
            ])
        }
    },
    function(e) {
        e.O(0, [137, 521, 451, 145, 526, 971, 117, 744], function() {
            return e(e.s = 8393)
        }), _N_E = e.O()
    }
]);
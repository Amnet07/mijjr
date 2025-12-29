(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [475], {
        9260: function(e, t, r) {
            Promise.resolve().then(r.bind(r, 4112))
        },
        4112: function(e, t, r) {
            "use strict";
            r.r(t), r.d(t, {
                default: function() {
                    return f
                },
                dynamic: function() {
                    return m
                }
            });
            var a = r(7437),
                n = r(2265),
                i = r(9376),
                o = r(521),
                l = r(2141),
                s = r(6070),
                c = r(2869),
                d = r(5186),
                u = r(2660),
                g = r(7648);
            let m = "force-dynamic";

            function f() {
                let e = (0, i.useRouter)(),
                    [t, r] = (0, n.useState)({
                        name: "",
                        platform: "",
                        patch_type: "",
                        description: "",
                        icon: "",
                        logo: "",
                        cover_photo: "",
                        background: "",
                        primary_color: "#8b5cf6"
                    }),
                    m = async r => {
                        r.preventDefault();
                        let a = t.name.toLowerCase().replace(/\s+/g, "-"),
                            {
                                error: n
                            } = await l.O.from("games").insert({
                                id: a,
                                ...t,
                                users: 0,
                                generations: 0,
                                active_users: Math.floor(1e4 * Math.random()) + 1e3
                            });
                        n ? alert("Error creating game: " + n.message) : (await l.O.from("delivery_settings").insert({
                            game_id: a
                        }), e.push("/admin/games/".concat(a)))
                    },
                    f = (e, t) => {
                        r(r => ({ ...r,
                            [e]: t
                        }))
                    };
                return (0, a.jsx)("div", {
                    className: "min-h-screen p-8",
                    children: (0, a.jsxs)("div", {
                        className: "container mx-auto max-w-3xl",
                        children: [(0, a.jsxs)(o.E.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            className: "mb-8",
                            children: [(0, a.jsx)(g.default, {
                                href: "/admin/games",
                                children: (0, a.jsxs)(c.z, {
                                    variant: "ghost",
                                    className: "mb-4 text-gray-400 hover:text-white",
                                    children: [(0, a.jsx)(u.Z, {
                                        className: "w-4 h-4 mr-2"
                                    }), "Back to Games"]
                                })
                            }), (0, a.jsx)("h1", {
                                className: "text-4xl font-bold text-white mb-2",
                                children: "Add New Game"
                            }), (0, a.jsx)("p", {
                                className: "text-gray-400",
                                children: "Create a new game entry"
                            })]
                        }), (0, a.jsx)(o.E.div, {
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
                            children: (0, a.jsxs)(s.Zb, {
                                className: "bg-gray-800 border-gray-700",
                                children: [(0, a.jsxs)(s.Ol, {
                                    children: [(0, a.jsx)(s.ll, {
                                        className: "text-white",
                                        children: "Game Information"
                                    }), (0, a.jsx)(s.SZ, {
                                        className: "text-gray-400",
                                        children: "Fill in the details for the new game"
                                    })]
                                }), (0, a.jsx)(s.aY, {
                                    children: (0, a.jsxs)("form", {
                                        onSubmit: m,
                                        className: "space-y-4",
                                        children: [(0, a.jsxs)("div", {
                                            className: "grid grid-cols-2 gap-4",
                                            children: [(0, a.jsxs)("div", {
                                                children: [(0, a.jsx)("label", {
                                                    className: "text-sm text-gray-400 mb-2 block",
                                                    children: "Name *"
                                                }), (0, a.jsx)(d.I, {
                                                    required: !0,
                                                    value: t.name,
                                                    onChange: e => f("name", e.target.value),
                                                    className: "bg-gray-900 border-gray-700 text-white",
                                                    placeholder: "Game Name"
                                                })]
                                            }), (0, a.jsxs)("div", {
                                                children: [(0, a.jsx)("label", {
                                                    className: "text-sm text-gray-400 mb-2 block",
                                                    children: "Platform *"
                                                }), (0, a.jsx)(d.I, {
                                                    required: !0,
                                                    value: t.platform,
                                                    onChange: e => f("platform", e.target.value),
                                                    className: "bg-gray-900 border-gray-700 text-white",
                                                    placeholder: "iOS, Android, PC, etc."
                                                })]
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("label", {
                                                className: "text-sm text-gray-400 mb-2 block",
                                                children: "Patch Type *"
                                            }), (0, a.jsx)(d.I, {
                                                required: !0,
                                                value: t.patch_type,
                                                onChange: e => f("patch_type", e.target.value),
                                                className: "bg-gray-900 border-gray-700 text-white",
                                                placeholder: "v1.0, Latest, etc."
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("label", {
                                                className: "text-sm text-gray-400 mb-2 block",
                                                children: "Description"
                                            }), (0, a.jsx)("textarea", {
                                                value: t.description,
                                                onChange: e => f("description", e.target.value),
                                                className: "w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500",
                                                placeholder: "Game description...",
                                                rows: 3
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("label", {
                                                className: "text-sm text-gray-400 mb-2 block",
                                                children: "Icon URL"
                                            }), (0, a.jsx)(d.I, {
                                                value: t.icon,
                                                onChange: e => f("icon", e.target.value),
                                                className: "bg-gray-900 border-gray-700 text-white",
                                                placeholder: "https://..."
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("label", {
                                                className: "text-sm text-gray-400 mb-2 block",
                                                children: "Logo URL"
                                            }), (0, a.jsx)(d.I, {
                                                value: t.logo,
                                                onChange: e => f("logo", e.target.value),
                                                className: "bg-gray-900 border-gray-700 text-white",
                                                placeholder: "https://..."
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("label", {
                                                className: "text-sm text-gray-400 mb-2 block",
                                                children: "Cover Photo URL"
                                            }), (0, a.jsx)(d.I, {
                                                value: t.cover_photo,
                                                onChange: e => f("cover_photo", e.target.value),
                                                className: "bg-gray-900 border-gray-700 text-white",
                                                placeholder: "https://..."
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("label", {
                                                className: "text-sm text-gray-400 mb-2 block",
                                                children: "Background URL"
                                            }), (0, a.jsx)(d.I, {
                                                value: t.background,
                                                onChange: e => f("background", e.target.value),
                                                className: "bg-gray-900 border-gray-700 text-white",
                                                placeholder: "https://..."
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            children: [(0, a.jsx)("label", {
                                                className: "text-sm text-gray-400 mb-2 block",
                                                children: "Primary Color"
                                            }), (0, a.jsxs)("div", {
                                                className: "flex gap-2",
                                                children: [(0, a.jsx)(d.I, {
                                                    type: "color",
                                                    value: t.primary_color,
                                                    onChange: e => f("primary_color", e.target.value),
                                                    className: "w-20 h-10 bg-gray-900 border-gray-700"
                                                }), (0, a.jsx)(d.I, {
                                                    value: t.primary_color,
                                                    onChange: e => f("primary_color", e.target.value),
                                                    className: "flex-1 bg-gray-900 border-gray-700 text-white",
                                                    placeholder: "#8b5cf6"
                                                })]
                                            })]
                                        }), (0, a.jsxs)("div", {
                                            className: "flex gap-4 pt-4",
                                            children: [(0, a.jsx)(c.z, {
                                                type: "submit",
                                                className: "flex-1 bg-purple-600 hover:bg-purple-700",
                                                children: "Create Game"
                                            }), (0, a.jsx)(g.default, {
                                                href: "/admin/games",
                                                className: "flex-1",
                                                children: (0, a.jsx)(c.z, {
                                                    type: "button",
                                                    variant: "outline",
                                                    className: "w-full border-gray-700 text-gray-300",
                                                    children: "Cancel"
                                                })
                                            })]
                                        })]
                                    })
                                })]
                            })
                        })]
                    })
                })
            }
        },
        2869: function(e, t, r) {
            "use strict";
            r.d(t, {
                z: function() {
                    return s
                }
            });
            var a = r(7437),
                n = r(2265),
                i = r(535),
                o = r(4508);
            let l = (0, i.j)("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", {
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
                s = n.forwardRef((e, t) => {
                    let {
                        className: r,
                        variant: n,
                        size: i,
                        ...s
                    } = e;
                    return (0, a.jsx)("button", {
                        className: (0, o.cn)(l({
                            variant: n,
                            size: i,
                            className: r
                        })),
                        ref: t,
                        ...s
                    })
                });
            s.displayName = "Button"
        },
        6070: function(e, t, r) {
            "use strict";
            r.d(t, {
                Ol: function() {
                    return l
                },
                SZ: function() {
                    return c
                },
                Zb: function() {
                    return o
                },
                aY: function() {
                    return d
                },
                ll: function() {
                    return s
                }
            });
            var a = r(7437),
                n = r(2265),
                i = r(4508);
            let o = n.forwardRef((e, t) => {
                let {
                    className: r,
                    ...n
                } = e;
                return (0, a.jsx)("div", {
                    ref: t,
                    className: (0, i.cn)("rounded-lg border bg-card text-card-foreground shadow-sm", r),
                    ...n
                })
            });
            o.displayName = "Card";
            let l = n.forwardRef((e, t) => {
                let {
                    className: r,
                    ...n
                } = e;
                return (0, a.jsx)("div", {
                    ref: t,
                    className: (0, i.cn)("flex flex-col space-y-1.5 p-6", r),
                    ...n
                })
            });
            l.displayName = "CardHeader";
            let s = n.forwardRef((e, t) => {
                let {
                    className: r,
                    ...n
                } = e;
                return (0, a.jsx)("h3", {
                    ref: t,
                    className: (0, i.cn)("text-2xl font-semibold leading-none tracking-tight", r),
                    ...n
                })
            });
            s.displayName = "CardTitle";
            let c = n.forwardRef((e, t) => {
                let {
                    className: r,
                    ...n
                } = e;
                return (0, a.jsx)("p", {
                    ref: t,
                    className: (0, i.cn)("text-sm text-muted-foreground", r),
                    ...n
                })
            });
            c.displayName = "CardDescription";
            let d = n.forwardRef((e, t) => {
                let {
                    className: r,
                    ...n
                } = e;
                return (0, a.jsx)("div", {
                    ref: t,
                    className: (0, i.cn)("p-6 pt-0", r),
                    ...n
                })
            });
            d.displayName = "CardContent", n.forwardRef((e, t) => {
                let {
                    className: r,
                    ...n
                } = e;
                return (0, a.jsx)("div", {
                    ref: t,
                    className: (0, i.cn)("flex items-center p-6 pt-0", r),
                    ...n
                })
            }).displayName = "CardFooter"
        },
        5186: function(e, t, r) {
            "use strict";
            r.d(t, {
                I: function() {
                    return o
                }
            });
            var a = r(7437),
                n = r(2265),
                i = r(4508);
            let o = n.forwardRef((e, t) => {
                let {
                    className: r,
                    type: n,
                    ...o
                } = e;
                return (0, a.jsx)("input", {
                    type: n,
                    className: (0, i.cn)("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", r),
                    ref: t,
                    ...o
                })
            });
            o.displayName = "Input"
        },
        2141: function(e, t, r) {
            "use strict";
            r.d(t, {
                O: function() {
                    return i
                }
            });
            class a {
                from(e) {
                    return new n(e)
                }
            }
            class n {
                select() {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "*",
                        t = arguments.length > 1 ? arguments[1] : void 0;
                    return this.selectColumns = e, this.selectOptions = t || {}, this.pendingOperation = "select", this
                }
                eq(e, t) {
                    return this.filters.push({
                        type: "eq",
                        column: e,
                        value: t
                    }), this
                }
                ilike(e, t) {
                    return this.filters.push({
                        type: "ilike",
                        column: e,
                        value: t
                    }), this
                }
                limit(e) {
                    return this.limitCount = e, this
                }
                single() {
                    return this.singleResult = !0, this
                }
                order(e, t) {
                    return this.orderColumn = e, this.orderAscending = (null == t ? void 0 : t.ascending) !== !1, this
                }
                insert(e) {
                    return this.pendingOperation = "insert", this.pendingData = e, this
                }
                update(e) {
                    return this.pendingOperation = "update", this.pendingData = e, this
                }
                upsert(e, t) {
                    return this.pendingOperation = "upsert", this.pendingData = e, this
                }
                delete() {
                    return this.pendingOperation = "delete", this
                }
                async executeInsert() {
                    try {
                        let e = this.getEndpoint(),
                            t = Array.isArray(this.pendingData) ? this.pendingData : [this.pendingData],
                            r = [];
                        for (let a of t) {
                            let t = await fetch(e, {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(a)
                            });
                            if (!t.ok) {
                                let e = await t.json();
                                return {
                                    data: null,
                                    error: Error(e.error || "Insert failed")
                                }
                            }
                            r.push(await t.json())
                        }
                        return {
                            data: r,
                            error: null
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e
                        }
                    }
                }
                async executeUpdate() {
                    try {
                        let e = this.filters.find(e => "id" === e.column || "game_id" === e.column || "app_id" === e.column);
                        if (!e) return {
                            data: null,
                            error: Error("No ID filter for update")
                        };
                        let t = this.getEndpoint();
                        if ("delivery_settings" === this.table || "app_delivery_settings" === this.table) {
                            t = "/api/settings/delivery";
                            let r = { ...this.pendingData
                            };
                            "game_id" === e.column && (r.game_id = e.value), "app_id" === e.column && (r.app_id = e.value);
                            let a = await fetch(t, {
                                method: "PUT",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(r)
                            });
                            if (!a.ok) {
                                let e = await a.json();
                                return {
                                    data: null,
                                    error: Error(e.error || "Update failed")
                                }
                            }
                            return {
                                data: await a.json(),
                                error: null
                            }
                        }
                        if ("global_settings" === this.table) {
                            t = "/api/settings";
                            let e = await fetch(t, {
                                method: "PUT",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify(this.pendingData)
                            });
                            if (!e.ok) {
                                let t = await e.json();
                                return {
                                    data: null,
                                    error: Error(t.error || "Update failed")
                                }
                            }
                            return {
                                data: await e.json(),
                                error: null
                            }
                        }
                        "id" === e.column && (t = "".concat(t, "/").concat(e.value));
                        let r = await fetch(t, {
                            method: "PUT",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(this.pendingData)
                        });
                        if (!r.ok) {
                            let e = await r.json();
                            return {
                                data: null,
                                error: Error(e.error || "Update failed")
                            }
                        }
                        return {
                            data: await r.json(),
                            error: null
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e
                        }
                    }
                }
                async executeDelete() {
                    try {
                        let e = this.filters.find(e => "id" === e.column || "game_id" === e.column);
                        if (!e) return {
                            data: null,
                            error: Error("No ID filter for delete")
                        };
                        let t = this.getEndpoint();
                        "resources" === this.table && "game_id" === e.column ? t = "/api/resources?game_id=".concat(e.value) : "id" === e.column && (t = "".concat(t, "/").concat(e.value));
                        let r = await fetch(t, {
                            method: "DELETE"
                        });
                        if (!r.ok) {
                            let e = await r.json();
                            return {
                                data: null,
                                error: Error(e.error || "Delete failed")
                            }
                        }
                        return {
                            data: {
                                success: !0
                            },
                            error: null
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e
                        }
                    }
                }
                async executeSelect() {
                    try {
                        let e = this.getEndpoint(),
                            t = new URLSearchParams,
                            r = !1;
                        for (let a of this.filters)
                            if ("eq" === a.type) "id" === a.column ? (e = "".concat(e, "/").concat(a.value), r = !0) : "game_id" === a.column ? t.set("game_id", a.value) : "app_id" === a.column && t.set("app_id", a.value);
                            else if ("ilike" === a.type && "name" === a.column) {
                            let e = a.value.replace(/%/g, "");
                            t.set("search", e)
                        }
                        if ("delivery_settings" === this.table) {
                            e = "/api/settings/delivery";
                            let r = this.filters.find(e => "game_id" === e.column);
                            r && t.set("game_id", r.value)
                        } else if ("app_delivery_settings" === this.table) {
                            e = "/api/settings/delivery";
                            let r = this.filters.find(e => "app_id" === e.column);
                            r && t.set("app_id", r.value)
                        } else "global_settings" === this.table && (e = "/api/settings");
                        let a = t.toString(),
                            n = a && !r ? "".concat(e, "?").concat(a) : e,
                            i = await fetch(n);
                        if (!i.ok) {
                            if (404 === i.status) return {
                                data: this.singleResult ? null : [],
                                error: null,
                                count: 0
                            };
                            let e = await i.json();
                            return {
                                data: null,
                                error: Error(e.error || "Fetch failed")
                            }
                        }
                        let o = await i.json(),
                            l = null;
                        return "exact" === this.selectOptions.count && (l = Array.isArray(o) ? o.length : o ? 1 : 0), this.limitCount && Array.isArray(o) && (o = o.slice(0, this.limitCount)), this.singleResult && Array.isArray(o) && (o = o[0] || null), {
                            data: o,
                            error: null,
                            count: l
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e
                        }
                    }
                }
                async execute() {
                    switch (this.pendingOperation) {
                        case "insert":
                            return this.executeInsert();
                        case "update":
                        case "upsert":
                            return this.executeUpdate();
                        case "delete":
                            return this.executeDelete();
                        default:
                            return this.executeSelect()
                    }
                }
                getEndpoint() {
                    switch (this.table) {
                        case "games":
                            return "/api/games";
                        case "apps":
                            return "/api/apps";
                        case "resources":
                            return "/api/resources";
                        case "delivery_settings":
                        case "app_delivery_settings":
                            return "/api/settings/delivery";
                        case "global_settings":
                            return "/api/settings";
                        default:
                            return "/api/".concat(this.table)
                    }
                }
                then(e, t) {
                    return this.execute().then(e, t)
                }
                constructor(e) {
                    this.filters = [], this.selectColumns = "*", this.selectOptions = {}, this.limitCount = null, this.singleResult = !1, this.orderColumn = null, this.orderAscending = !0, this.pendingOperation = "select", this.pendingData = null, this.table = e
                }
            }
            let i = new a
        },
        4508: function(e, t, r) {
            "use strict";
            r.d(t, {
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
                    return i
                },
                uI: function() {
                    return o
                }
            });
            var a = r(1994),
                n = r(3335);

            function i() {
                for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                return (0, n.m6)((0, a.W)(t))
            }

            function o(e) {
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
        2660: function(e, t, r) {
            "use strict";
            r.d(t, {
                Z: function() {
                    return a
                }
            });
            let a = (0, r(9763).Z)("ArrowLeft", [
                ["path", {
                    d: "m12 19-7-7 7-7",
                    key: "1l729n"
                }],
                ["path", {
                    d: "M19 12H5",
                    key: "x3x0zl"
                }]
            ])
        },
        9376: function(e, t, r) {
            "use strict";
            var a = r(5475);
            r.o(a, "useParams") && r.d(t, {
                useParams: function() {
                    return a.useParams
                }
            }), r.o(a, "usePathname") && r.d(t, {
                usePathname: function() {
                    return a.usePathname
                }
            }), r.o(a, "useRouter") && r.d(t, {
                useRouter: function() {
                    return a.useRouter
                }
            })
        },
        535: function(e, t, r) {
            "use strict";
            r.d(t, {
                j: function() {
                    return o
                }
            });
            var a = r(1994);
            let n = e => "boolean" == typeof e ? `${e}` : 0 === e ? "0" : e,
                i = a.W,
                o = (e, t) => r => {
                    var a;
                    if ((null == t ? void 0 : t.variants) == null) return i(e, null == r ? void 0 : r.class, null == r ? void 0 : r.className);
                    let {
                        variants: o,
                        defaultVariants: l
                    } = t, s = Object.keys(o).map(e => {
                        let t = null == r ? void 0 : r[e],
                            a = null == l ? void 0 : l[e];
                        if (null === t) return null;
                        let i = n(t) || n(a);
                        return o[e][i]
                    }), c = r && Object.entries(r).reduce((e, t) => {
                        let [r, a] = t;
                        return void 0 === a || (e[r] = a), e
                    }, {});
                    return i(e, s, null == t ? void 0 : null === (a = t.compoundVariants) || void 0 === a ? void 0 : a.reduce((e, t) => {
                        let {
                            class: r,
                            className: a,
                            ...n
                        } = t;
                        return Object.entries(n).every(e => {
                            let [t, r] = e;
                            return Array.isArray(r) ? r.includes({ ...l,
                                ...c
                            }[t]) : ({ ...l,
                                ...c
                            })[t] === r
                        }) ? [...e, r, a] : e
                    }, []), null == r ? void 0 : r.class, null == r ? void 0 : r.className)
                }
        }
    },
    function(e) {
        e.O(0, [137, 521, 451, 971, 117, 744], function() {
            return e(e.s = 9260)
        }), _N_E = e.O()
    }
]);
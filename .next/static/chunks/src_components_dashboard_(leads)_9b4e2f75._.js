(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push([typeof document === "object" ? document.currentScript : undefined, {

"[project]/src/components/dashboard/(leads)/ManageLeads.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
// src/components/dashboard/(leads)/ManageLeads.js
__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/funnel.js [app-client] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [app-client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-x.js [app-client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-alert.js [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [app-client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/message-square.js [app-client] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.js [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/settings.js [app-client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/square-pen.js [app-client] (ecmascript) <export default as Edit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/save.js [app-client] (ecmascript) <export default as Save>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$dashboard$2f28$property$292f$PropertyDetails$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/dashboard/(property)/PropertyDetails.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
// Skeleton loader component
const TableSkeleton = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "animate-pulse",
        children: [
            ...Array(5)
        ].map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-gray-200",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "px-6 py-4 flex space-x-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 space-y-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-4 bg-gray-200 rounded w-3/4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 38,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-3 bg-gray-100 rounded w-1/2"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 39,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 37,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-24 h-4 bg-gray-200 rounded"
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 41,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-32 h-4 bg-gray-200 rounded"
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 42,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-20 h-6 bg-gray-200 rounded"
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 43,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-24 h-4 bg-gray-200 rounded"
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 44,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-32 h-8 bg-gray-200 rounded"
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 45,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                    lineNumber: 36,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, i, false, {
                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                lineNumber: 35,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)))
    }, void 0, false, {
        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
        lineNumber: 33,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = TableSkeleton;
// Debounce hook
const useDebounce = (value, delay)=>{
    _s();
    const [debouncedValue, setDebouncedValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(value);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDebounce.useEffect": ()=>{
            const handler = setTimeout({
                "useDebounce.useEffect.handler": ()=>{
                    setDebouncedValue(value);
                }
            }["useDebounce.useEffect.handler"], delay);
            return ({
                "useDebounce.useEffect": ()=>clearTimeout(handler)
            })["useDebounce.useEffect"];
        }
    }["useDebounce.useEffect"], [
        value,
        delay
    ]);
    return debouncedValue;
};
_s(useDebounce, "KDuPAtDOgxm8PU6legVJOb3oOmA=");
const ManageLeads = ()=>{
    var _currentUserProfile_roleId, _getVisitorData, _getPropertyData;
    _s1();
    const [leads, setLeads] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [users, setUsers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [visitorsMap, setVisitorsMap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [propertiesMap, setPropertiesMap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [paginationLoading, setPaginationLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // For pagination changes
    const [roleLoading, setRoleLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [success, setSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [currentUser, setCurrentUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [currentUserProfile, setCurrentUserProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [roleCache, setRoleCache] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    // Pagination state for leads
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [pageSize, setPageSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(10);
    const [totalItems, setTotalItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // Background loading states
    const [backgroundLoading, setBackgroundLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        visitors: false,
        properties: false,
        users: false
    });
    // Track if data was loaded from cache
    const [loadedFromCache, setLoadedFromCache] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Pagination settings for different data sources
    const [dataSources, setDataSources] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        visitors: {
            page: 1,
            size: 100,
            loading: false
        },
        properties: {
            page: 1,
            size: 500,
            loading: false
        },
        users: {
            page: 1,
            size: 50,
            loading: false
        }
    });
    // Track when initial property fetch is complete
    const [propertiesLoadComplete, setPropertiesLoadComplete] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Settings panel state
    const [showSettings, setShowSettings] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Interactive features state
    const [searchTerm, setSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const debouncedSearchTerm = useDebounce(searchTerm, 300);
    const [statusFilter, setStatusFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [sortConfig, setSortConfig] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        key: "createdAt",
        direction: "descending"
    });
    // Per-row state
    const [selectedAgents, setSelectedAgents] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [assignLoading, setAssignLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [statusLoading, setStatusLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [remarksEditing, setRemarksEditing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [remarksValues, setRemarksValues] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [remarksLoading, setRemarksLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    // Reply functionality state
    const [replyingToLead, setReplyingToLead] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [replyMessage, setReplyMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [replyLoading, setReplyLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Property details view state
    const [viewingProperty, setViewingProperty] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Cache refs - In-memory cache for current session
    const visitorsCache = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const propertiesCache = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const usersCache = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const leadsCache = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const CACHE_TTL = 30000; // 30 seconds for in-memory
    const PERSISTENT_CACHE_TTL = 5 * 60 * 1000; // 5 minutes for localStorage
    // Persistent cache helpers
    const persistentCache = {
        set: (key, data)=>{
            try {
                const cacheData = {
                    data,
                    timestamp: Date.now()
                };
                localStorage.setItem("leads_cache_".concat(key), JSON.stringify(cacheData));
            } catch (e) {
                console.warn('Failed to cache data:', e);
            }
        },
        get: (key)=>{
            try {
                const cached = localStorage.getItem("leads_cache_".concat(key));
                if (!cached) return null;
                const { data, timestamp } = JSON.parse(cached);
                if (Date.now() - timestamp > PERSISTENT_CACHE_TTL) {
                    localStorage.removeItem("leads_cache_".concat(key));
                    return null;
                }
                return data;
            } catch (e) {
                return null;
            }
        },
        clear: (pattern)=>{
            try {
                if (pattern) {
                    Object.keys(localStorage).filter((key)=>key.includes("leads_cache_".concat(pattern))).forEach((key)=>localStorage.removeItem(key));
                } else {
                    Object.keys(localStorage).filter((key)=>key.startsWith('leads_cache_')).forEach((key)=>localStorage.removeItem(key));
                }
            } catch (e) {
                console.warn('Failed to clear cache:', e);
            }
        }
    };
    const baseUrl = ("TURBOPACK compile-time value", "https://api-fidworx.vercel.app");
    const apiKey = ("TURBOPACK compile-time value", "fdafsdaf2424vfe3");
    const propertyTypeConfig = {
        "co-working": {
            endpoint: "/api/coreCoWorkingSpaceData"
        },
        office: {
            endpoint: "/api/coreOfficeSpaceData"
        },
        managed: {
            endpoint: "/api/coreManagedOfficeData"
        }
    };
    const toUrl = (endpoint, baseUrl)=>{
        if (/^https?:\/\//i.test(endpoint)) return endpoint;
        const origin = baseUrl || "https://fidworx.vercel.app";
        return "".concat(origin.replace(/\/$/, "")).concat(endpoint.startsWith("/") ? endpoint : "/".concat(endpoint));
    };
    const fetchAPI = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[fetchAPI]": async function(endpoint) {
            let options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            const { method = "GET", body = null } = options;
            const config = {
                method,
                headers: {
                    "x-api-key": apiKey,
                    "Content-Type": "application/json"
                },
                body: body ? JSON.stringify(body) : null
            };
            const res = await fetch(toUrl(endpoint, baseUrl), config);
            if (res.status === 401) {
                if ("TURBOPACK compile-time truthy", 1) {
                    document.cookie.split(";").forEach({
                        "ManageLeads.useCallback[fetchAPI]": (c)=>{
                            document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
                        }
                    }["ManageLeads.useCallback[fetchAPI]"]);
                    window.location.href = "/login";
                }
                throw new Error("Session expired. Redirecting to login.");
            }
            if (!res.ok) {
                const errorBody = await res.json().catch({
                    "ManageLeads.useCallback[fetchAPI]": ()=>({
                            message: res.statusText
                        })
                }["ManageLeads.useCallback[fetchAPI]"]);
                throw new Error(errorBody.message || "An error occurred: ".concat(res.status));
            }
            return res.json();
        }
    }["ManageLeads.useCallback[fetchAPI]"], [
        apiKey,
        baseUrl
    ]);
    const getUserIdFromCookies = ()=>{
        if (typeof document === "undefined") return null;
        const match = document.cookie.match(new RegExp("(^| )userId=([^;]+)"));
        return match ? match[2] : null;
    };
    const showMessage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[showMessage]": (type, message)=>{
            setSuccess(type === "success" ? message : null);
            setError(type === "error" ? message : null);
            setTimeout({
                "ManageLeads.useCallback[showMessage]": ()=>{
                    setSuccess(null);
                    setError(null);
                }
            }["ManageLeads.useCallback[showMessage]"], 5000);
        }
    }["ManageLeads.useCallback[showMessage]"], []);
    // Cleanup old cache on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ManageLeads.useEffect": ()=>{
            const cleanupOldCache = {
                "ManageLeads.useEffect.cleanupOldCache": ()=>{
                    try {
                        const now = Date.now();
                        Object.keys(localStorage).filter({
                            "ManageLeads.useEffect.cleanupOldCache": (key)=>key.startsWith('leads_cache_')
                        }["ManageLeads.useEffect.cleanupOldCache"]).forEach({
                            "ManageLeads.useEffect.cleanupOldCache": (key)=>{
                                try {
                                    const cached = localStorage.getItem(key);
                                    if (cached) {
                                        const { timestamp } = JSON.parse(cached);
                                        if (now - timestamp > PERSISTENT_CACHE_TTL) {
                                            localStorage.removeItem(key);
                                        }
                                    }
                                } catch (e) {
                                    localStorage.removeItem(key);
                                }
                            }
                        }["ManageLeads.useEffect.cleanupOldCache"]);
                    } catch (e) {
                        console.warn('Failed to cleanup cache:', e);
                    }
                }
            }["ManageLeads.useEffect.cleanupOldCache"];
            cleanupOldCache();
        }
    }["ManageLeads.useEffect"], [
        PERSISTENT_CACHE_TTL
    ]);
    // Optimized initialization - load critical data first, then background data
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ManageLeads.useEffect": ()=>{
            // Inside the initialization effect where userId is read from cookies
            const userId = getUserIdFromCookies();
            if (userId) {
                // Before: setCurrentUser(userId);
                setCurrentUser({
                    userId
                }); // keep a stable shape: { userId: string }
                initializeData(userId);
            } else {
                setError("User not found. Please log in again.");
                setLoading(false);
            }
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["ManageLeads.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ManageLeads.useEffect": ()=>{
            if (currentUserProfile && users.length === 0 && (currentUser === null || currentUser === void 0 ? void 0 : currentUser.userId)) {
                fetchUsers(currentUserProfile, currentUser.userId).catch(console.error);
            }
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["ManageLeads.useEffect"], [
        currentUserProfile,
        currentUser === null || currentUser === void 0 ? void 0 : currentUser.userId,
        users.length
    ]);
    // Separate effect for leads refetch (when pagination or filter changes)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ManageLeads.useEffect": ()=>{
            if (currentUser === null || currentUser === void 0 ? void 0 : currentUser.userId) {
                // Mark as pagination change if not first page or if page size changed
                const isPaginationChange = currentPage !== 1 || pageSize !== 10;
                fetchLeads(currentUser.userId, currentPage, pageSize, statusFilter, false, isPaginationChange);
            }
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["ManageLeads.useEffect"], [
        currentUser === null || currentUser === void 0 ? void 0 : currentUser.userId,
        currentPage,
        pageSize,
        statusFilter
    ]);
    // Reset to page 1 when filter changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ManageLeads.useEffect": ()=>{
            if (currentPage !== 1 && statusFilter) {
                setCurrentPage(1);
            }
        }
    }["ManageLeads.useEffect"], [
        statusFilter,
        currentPage
    ]);
    const initializeData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[initializeData]": async (userId)=>{
            // CRITICAL: Check for cached data FIRST before showing loader
            const leadsKey = "leads:".concat(userId, ":").concat(currentPage, ":").concat(pageSize, ":").concat(statusFilter || '');
            const cachedLeads = persistentCache.get(leadsKey);
            const hasCachedData = !!cachedLeads;
            // If we have cached data, load it immediately (instant display!)
            if (hasCachedData) {
                setLeads(cachedLeads.data || []);
                setTotalItems(cachedLeads.total || 0);
                setLoading(false); // Don't show spinner, we have data!
                setLoadedFromCache(true); // Mark that we loaded from cache
                // Load cached visitors and properties too for complete instant experience
                const visitorsKey = "visitors_".concat(dataSources.visitors.page, "_").concat(dataSources.visitors.size);
                const propertiesKey = "properties_".concat(dataSources.properties.page, "_").concat(dataSources.properties.size);
                const usersKey = "users:".concat(dataSources.users.page, ":").concat(dataSources.users.size);
                const cachedVisitors = persistentCache.get(visitorsKey);
                const cachedProperties = persistentCache.get(propertiesKey);
                const cachedUsers = persistentCache.get(usersKey);
                if (cachedVisitors) setVisitorsMap({
                    "ManageLeads.useCallback[initializeData]": (prev)=>({
                            ...prev,
                            ...cachedVisitors
                        })
                }["ManageLeads.useCallback[initializeData]"]);
                if (cachedProperties) {
                    setPropertiesMap({
                        "ManageLeads.useCallback[initializeData]": (prev)=>({
                                ...prev,
                                ...cachedProperties
                            })
                    }["ManageLeads.useCallback[initializeData]"]);
                    setPropertiesLoadComplete(true);
                }
                if (cachedUsers) setUsers(cachedUsers);
                // Clear cache indicator after 3 seconds
                setTimeout({
                    "ManageLeads.useCallback[initializeData]": ()=>setLoadedFromCache(false)
                }["ManageLeads.useCallback[initializeData]"], 3000);
            } else {
                // No cached data, show loading spinner
                setLoading(true);
                setLoadedFromCache(false);
            }
            try {
                // Phase 1: Get the current user's profile first, as permissions are needed.
                const profileResult = await fetchCurrentUserProfile(userId);
                // Phase 2: Now fetch leads and assignable users in parallel (will use cache or fetch fresh).
                await Promise.all([
                    fetchLeads(userId, currentPage, pageSize, statusFilter),
                    profileResult ? fetchUsers(profileResult, userId).catch(console.error) : Promise.resolve()
                ]);
                setLoading(false); // UI is shown after data is loaded.
                // Phase 3: Load non-critical background data (visitors, properties) - will use cache or fetch fresh.
                Promise.all([
                    fetchVisitors().catch(console.error),
                    fetchProperties().catch(console.error)
                ]);
            } catch (err) {
                console.error("Error initializing data:", err);
                showMessage("error", "Failed to load initial page data.");
                setLoading(false);
            }
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["ManageLeads.useCallback[initializeData]"], [
        currentPage,
        pageSize,
        statusFilter,
        dataSources
    ]);
    const fetchLeads = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[fetchLeads]": async function(requesterId, page, size, status) {
            let forceRefresh = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : false, isPaginationChange = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : false;
            const cacheKey = "leads:".concat(requesterId, ":").concat(page, ":").concat(size, ":").concat(status || '');
            // Check in-memory cache first
            const memCached = leadsCache.current.get(cacheKey);
            if (!forceRefresh && memCached && Date.now() - memCached.timestamp < CACHE_TTL) {
                setLeads(memCached.data);
                setTotalItems(memCached.total);
                setPaginationLoading(false);
                return;
            }
            // Check persistent cache for instant load
            if (!forceRefresh) {
                const persistentCached = persistentCache.get(cacheKey);
                if (persistentCached) {
                    setLeads(persistentCached.data || []);
                    setTotalItems(persistentCached.total || 0);
                    setPaginationLoading(false);
                // Continue to fetch fresh data in background
                } else if (isPaginationChange) {
                    // No cache available for this page, show skeleton
                    setPaginationLoading(true);
                }
            }
            try {
                const statusQuery = status ? "&status=".concat(status) : "";
                const endpoint = "/api/getLeadsDataWithRequesterId?requesterId=".concat(requesterId, "&page=").concat(page, "&size=").concat(size).concat(statusQuery);
                const response = await fetchAPI(endpoint);
                if (response.success) {
                    const leadsData = response.data || [];
                    const totalData = response.total || 0;
                    setLeads(leadsData);
                    setTotalItems(totalData);
                    setPaginationLoading(false);
                    // Store in both caches
                    leadsCache.current.set(cacheKey, {
                        data: leadsData,
                        total: totalData,
                        timestamp: Date.now()
                    });
                    persistentCache.set(cacheKey, {
                        data: leadsData,
                        total: totalData
                    });
                    const newTotalPages = Math.ceil(totalData / size) || 1;
                    if (page > newTotalPages && page > 1) setCurrentPage(1);
                } else {
                    throw new Error(response.message || "Failed to fetch leads");
                }
            } catch (err) {
                var _err_message, _err_message1;
                console.error("Error fetching leads:", err);
                const errorMessage = err.message || "Failed to fetch leads";
                showMessage("error", "Failed to fetch leads: ".concat(errorMessage));
                setPaginationLoading(false);
                // If it's a network error, try to load from cache as fallback
                if (((_err_message = err.message) === null || _err_message === void 0 ? void 0 : _err_message.includes('network')) || ((_err_message1 = err.message) === null || _err_message1 === void 0 ? void 0 : _err_message1.includes('fetch'))) {
                    const fallbackCache = persistentCache.get(cacheKey);
                    if (fallbackCache) {
                        setLeads(fallbackCache.data || []);
                        setTotalItems(fallbackCache.total || 0);
                        showMessage("error", "Network error. Showing cached data.");
                    }
                }
            }
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["ManageLeads.useCallback[fetchLeads]"], [
        CACHE_TTL
    ]);
    // Memoized roles fetch
    const fetchAllRoles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[fetchAllRoles]": async ()=>{
            const cacheKey = "all_roles";
            if (usersCache.current.has(cacheKey)) {
                return usersCache.current.get(cacheKey);
            }
            try {
                const response = await fetchAPI("/api/getRolesData");
                if (response.success && Array.isArray(response.data)) {
                    const cache = response.data.reduce({
                        "ManageLeads.useCallback[fetchAllRoles].cache": (acc, role)=>{
                            acc[role._id] = role.roleName;
                            return acc;
                        }
                    }["ManageLeads.useCallback[fetchAllRoles].cache"], {});
                    setRoleCache(cache);
                    usersCache.current.set(cacheKey, cache);
                    return cache;
                }
                return {};
            } catch (err) {
                console.error("Could not pre-fetch roles:", err);
                return {};
            }
        }
    }["ManageLeads.useCallback[fetchAllRoles]"], [
        fetchAPI
    ]);
    const fetchVisitors = async ()=>{
        const cacheKey = "visitors_".concat(dataSources.visitors.page, "_").concat(dataSources.visitors.size);
        // Check in-memory cache
        if (visitorsCache.current.has(cacheKey)) {
            const cached = visitorsCache.current.get(cacheKey);
            setVisitorsMap((prev)=>({
                    ...prev,
                    ...cached
                }));
            return;
        }
        // Check persistent cache for instant load
        const persistentCached = persistentCache.get(cacheKey);
        if (persistentCached) {
            setVisitorsMap((prev)=>({
                    ...prev,
                    ...persistentCached
                }));
            visitorsCache.current.set(cacheKey, persistentCached);
        // Continue to fetch fresh data in background
        }
        setBackgroundLoading((prev)=>({
                ...prev,
                visitors: true
            }));
        try {
            const { page, size } = dataSources.visitors;
            const response = await fetchAPI("/api/coreVisitUsersData?page=".concat(page, "&size=").concat(size));
            if (response.success) {
                const newMap = (response.data || []).reduce((acc, visitor)=>{
                    acc[visitor._id] = visitor;
                    return acc;
                }, {});
                visitorsCache.current.set(cacheKey, newMap);
                persistentCache.set(cacheKey, newMap);
                setVisitorsMap((prev)=>({
                        ...prev,
                        ...newMap
                    }));
            }
        } catch (err) {
            console.error("Error fetching visitors:", err);
        } finally{
            setBackgroundLoading((prev)=>({
                    ...prev,
                    visitors: false
                }));
        }
    };
    const fetchProperties = async ()=>{
        const cacheKey = "properties_".concat(dataSources.properties.page, "_").concat(dataSources.properties.size);
        // Check in-memory cache
        if (propertiesCache.current.has(cacheKey)) {
            const cached = propertiesCache.current.get(cacheKey);
            setPropertiesMap((prev)=>({
                    ...prev,
                    ...cached
                }));
            setPropertiesLoadComplete(true);
            return;
        }
        // Check persistent cache for instant load
        const persistentCached = persistentCache.get(cacheKey);
        if (persistentCached) {
            setPropertiesMap((prev)=>({
                    ...prev,
                    ...persistentCached
                }));
            propertiesCache.current.set(cacheKey, persistentCached);
            setPropertiesLoadComplete(true);
        // Continue to fetch fresh data in background
        }
        setBackgroundLoading((prev)=>({
                ...prev,
                properties: true
            }));
        try {
            const { page, size } = dataSources.properties;
            const promises = Object.entries(propertyTypeConfig).map((param)=>{
                let [type, config] = param;
                return fetchAPI("".concat(config.endpoint, "?page=").concat(page, "&size=").concat(size)).then((res)=>(res.data || []).map((p)=>({
                            ...p,
                            propertyType: type
                        })));
            });
            const results = await Promise.all(promises);
            const allProps = results.flat();
            const newMap = allProps.reduce((acc, prop)=>{
                acc[prop._id] = prop;
                return acc;
            }, {});
            propertiesCache.current.set(cacheKey, newMap);
            persistentCache.set(cacheKey, newMap);
            setPropertiesMap((prev)=>({
                    ...prev,
                    ...newMap
                }));
            setPropertiesLoadComplete(true);
        } catch (err) {
            console.error("Error fetching properties:", err);
            setPropertiesLoadComplete(true); // Mark as complete even on error
        } finally{
            setBackgroundLoading((prev)=>({
                    ...prev,
                    properties: false
                }));
        }
    };
    const fetchCurrentUserProfile = async (userId)=>{
        setRoleLoading(true);
        try {
            const profile = await fetchAPI("/api/getUsersProfileDataWithUserId?userId=".concat(userId));
            if (profile.success && profile.data) {
                const role = await fetchAPI("/api/getRoleDataWithId?RoleID=".concat(profile.data.roleId));
                if (role.success && role.data) {
                    const userProfile = {
                        ...profile.data,
                        roleId: {
                            _id: profile.data.roleId,
                            roleName: role.data.roleName
                        }
                    };
                    setCurrentUserProfile(userProfile);
                    return userProfile;
                } else {
                    throw new Error("Role data missing");
                }
            } else {
                throw new Error("Profile data missing");
            }
        } catch (err) {
            console.error("Error fetching current user profile:", err);
            showMessage("error", "Could not verify your permissions.");
            const fallbackProfile = {
                userId,
                roleId: {
                    roleName: "handler"
                }
            };
            setCurrentUserProfile(fallbackProfile);
            return fallbackProfile;
        } finally{
            setRoleLoading(false);
        }
    };
    // Replace the current fetchUsers with this version
    const fetchUsers = async (profileOverride, requesterIdOverride)=>{
        const cacheKey = "users:".concat(dataSources.users.page, ":").concat(dataSources.users.size);
        // Check in-memory cache
        if (usersCache.current.has(cacheKey)) {
            const cached = usersCache.current.get(cacheKey);
            setUsers(cached);
            return;
        }
        // Check persistent cache for instant load
        const persistentCached = persistentCache.get(cacheKey);
        if (persistentCached) {
            setUsers(persistentCached);
            usersCache.current.set(cacheKey, persistentCached);
        // Continue to fetch fresh data in background
        }
        setBackgroundLoading((prev)=>({
                ...prev,
                users: true
            }));
        try {
            // Ensure roles are available; fetch if cache is empty
            const roles = Object.keys(roleCache || {}).length > 0 ? roleCache : await fetchAllRoles();
            const { page, size } = dataSources.users;
            const response = await fetchAPI("/api/getFlattenedMasterUsersData?page=".concat(page, "&size=").concat(size));
            if (response.success) {
                var _effectiveProfile_roleId;
                let usersWithRoles = response.data.map((user)=>{
                    var _roles_user_roleId;
                    return {
                        ...user,
                        roleName: (_roles_user_roleId = roles === null || roles === void 0 ? void 0 : roles[user.roleId]) !== null && _roles_user_roleId !== void 0 ? _roles_user_roleId : "Unknown"
                    };
                });
                // Use the fresh profile and requester where provided
                const effectiveProfile = profileOverride !== null && profileOverride !== void 0 ? profileOverride : currentUserProfile;
                const requesterId = requesterIdOverride !== null && requesterIdOverride !== void 0 ? requesterIdOverride : currentUser === null || currentUser === void 0 ? void 0 : currentUser.userId;
                var _effectiveProfile_roleId_roleName;
                const currentUserRole = (_effectiveProfile_roleId_roleName = effectiveProfile === null || effectiveProfile === void 0 ? void 0 : (_effectiveProfile_roleId = effectiveProfile.roleId) === null || _effectiveProfile_roleId === void 0 ? void 0 : _effectiveProfile_roleId.roleName) !== null && _effectiveProfile_roleId_roleName !== void 0 ? _effectiveProfile_roleId_roleName : effectiveProfile === null || effectiveProfile === void 0 ? void 0 : effectiveProfile.roleName;
                let assignableUsers = usersWithRoles;
                if (currentUserRole === "manager") {
                    // Managers can assign to their handlers
                    assignableUsers = usersWithRoles.filter((u)=>u.roleName === "handler" && String(u.managerId) === String(requesterId));
                } else if (currentUserRole !== "admin") {
                    // Handlers: only themselves
                    assignableUsers = usersWithRoles.filter((u)=>String(u.userId) === String(requesterId));
                }
                usersCache.current.set(cacheKey, assignableUsers);
                persistentCache.set(cacheKey, assignableUsers);
                setUsers(assignableUsers);
            } else {
                throw new Error(response.message || "Failed to fetch assignable users.");
            }
        } catch (err) {
            console.error("Error fetching users:", err);
            showMessage("error", "Failed to fetch assignable users.");
        } finally{
            setBackgroundLoading((prev)=>({
                    ...prev,
                    users: false
                }));
        }
    };
    // Data source settings handlers
    const handleDataSourceChange = (source, field, value)=>{
        setDataSources((prev)=>({
                ...prev,
                [source]: {
                    ...prev[source],
                    [field]: parseInt(value) || 1
                }
            }));
    };
    const applyDataSourceSettings = async ()=>{
        try {
            setShowSettings(false);
            showMessage("success", "Updating data with new settings...");
            // Clear both in-memory and persistent caches
            visitorsCache.current.clear();
            propertiesCache.current.clear();
            usersCache.current.clear();
            persistentCache.clear(); // Clear all persistent cache
            setPropertiesLoadComplete(false);
            await Promise.all([
                fetchVisitors(),
                fetchProperties(),
                fetchUsers()
            ]);
            showMessage("success", "Data source settings updated successfully!");
        } catch (err) {
            showMessage("error", "Failed to apply settings.");
        }
    };
    // Helper functions with memoization
    const getVisitorData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[getVisitorData]": (visitorId)=>{
            if (typeof visitorId === "object" && visitorId !== null) {
                return visitorId;
            }
            return visitorsMap[visitorId] || {
                fullName: "Loading...",
                email: "",
                mobile: "",
                city: ""
            };
        }
    }["ManageLeads.useCallback[getVisitorData]"], [
        visitorsMap
    ]);
    const getPropertyData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[getPropertyData]": (propertyId)=>{
            if (typeof propertyId === "object" && propertyId !== null) {
                return propertyId;
            }
            // If property exists in map, return it
            if (propertiesMap[propertyId]) {
                return propertiesMap[propertyId];
            }
            // If still loading, show loading state
            if (!propertiesLoadComplete) {
                return {
                    buildingName: null,
                    propertyType: "",
                    _isLoading: true
                };
            }
            // If load complete but not found, show not found
            return {
                buildingName: "Not Found",
                propertyType: "",
                _isNotFound: true
            };
        }
    }["ManageLeads.useCallback[getPropertyData]"], [
        propertiesMap,
        propertiesLoadComplete
    ]);
    // Optimized property click handler
    const handlePropertyClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handlePropertyClick]": (propertyId)=>{
            if (propertyId) {
                const propertyIdString = typeof propertyId === "object" ? propertyId._id : propertyId;
                setViewingProperty(propertyIdString);
            }
        }
    }["ManageLeads.useCallback[handlePropertyClick]"], []);
    const handleBackFromProperty = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handleBackFromProperty]": ()=>{
            setViewingProperty(null);
        }
    }["ManageLeads.useCallback[handleBackFromProperty]"], []);
    // Optimistic UI updates for better UX
    const handleAssignLead = async (leadId)=>{
        var _currentUserProfile_roleId;
        if (!(currentUser === null || currentUser === void 0 ? void 0 : currentUser.userId)) {
            showMessage("error", "User not authenticated.");
            return;
        }
        const assignedAgentId = selectedAgents[leadId];
        if (!assignedAgentId) {
            showMessage("error", "Please select an agent to assign the lead.");
            return;
        }
        if (!currentUserProfile || ((_currentUserProfile_roleId = currentUserProfile.roleId) === null || _currentUserProfile_roleId === void 0 ? void 0 : _currentUserProfile_roleId.roleName) === "handler") {
            showMessage("error", "You do not have permission to assign leads.");
            return;
        }
        setAssignLoading((prev)=>({
                ...prev,
                [leadId]: true
            }));
        // Optimistic update
        const selectedAgent = users.find((u)=>u.userId === assignedAgentId);
        const updatedLeads = leads.map((lead)=>lead._id === leadId ? {
                ...lead,
                assignedAgentId: {
                    fullName: (selectedAgent === null || selectedAgent === void 0 ? void 0 : selectedAgent.fullName) || "Assigning..."
                }
            } : lead);
        setLeads(updatedLeads);
        try {
            const response = await fetchAPI("/api/assignLead", {
                method: "PATCH",
                body: {
                    leadId,
                    assignedAgentId,
                    requesterId: currentUser.userId
                }
            });
            if (response.success) {
                showMessage("success", "Lead assigned successfully!");
                setSelectedAgents((prev)=>({
                        ...prev,
                        [leadId]: ""
                    }));
                // Refresh the specific lead data
                await fetchLeads(currentUser.userId, currentPage, pageSize, statusFilter);
            } else {
                // Revert optimistic update
                await fetchLeads(currentUser.userId, currentPage, pageSize, statusFilter);
                showMessage("error", "Failed to assign lead: ".concat(response.message));
            }
        } catch (err) {
            // Revert optimistic update
            await fetchLeads(currentUser.userId, currentPage, pageSize, statusFilter);
            console.error("Error assigning lead:", err);
            showMessage("error", "Error assigning lead: ".concat(err.message));
        } finally{
            setAssignLoading((prev)=>({
                    ...prev,
                    [leadId]: false
                }));
        }
    };
    // Optimistic status update
    const handleStatusChange = async (leadId, newStatus, currentStatus)=>{
        if (newStatus === currentStatus) return;
        if (!(currentUser === null || currentUser === void 0 ? void 0 : currentUser.userId)) {
            showMessage("error", "User not authenticated.");
            return;
        }
        setStatusLoading((prev)=>({
                ...prev,
                [leadId]: true
            }));
        // Optimistic update
        const updatedLeads = leads.map((lead)=>lead._id === leadId ? {
                ...lead,
                status: newStatus
            } : lead);
        setLeads(updatedLeads);
        try {
            const response = await fetchAPI("/api/patchLeadStatus?leadId=".concat(leadId, "&requesterId=").concat(currentUser.userId), {
                method: "PATCH",
                body: {
                    status: newStatus
                }
            });
            if (response.success) {
                showMessage("success", "Status updated successfully!");
            } else {
                // Revert optimistic update
                const revertedLeads = leads.map((lead)=>lead._id === leadId ? {
                        ...lead,
                        status: currentStatus
                    } : lead);
                setLeads(revertedLeads);
                showMessage("error", "Failed to update status: ".concat(response.message));
            }
        } catch (error) {
            // Revert optimistic update
            const revertedLeads = leads.map((lead)=>lead._id === leadId ? {
                    ...lead,
                    status: currentStatus
                } : lead);
            setLeads(revertedLeads);
            console.error("Error updating status:", error);
            showMessage("error", "Error updating status: ".concat(error.message));
        } finally{
            setStatusLoading((prev)=>({
                    ...prev,
                    [leadId]: false
                }));
        }
    };
    const handleAgentSelection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handleAgentSelection]": (leadId, agentId)=>{
            setSelectedAgents({
                "ManageLeads.useCallback[handleAgentSelection]": (prev)=>({
                        ...prev,
                        [leadId]: agentId
                    })
            }["ManageLeads.useCallback[handleAgentSelection]"]);
        }
    }["ManageLeads.useCallback[handleAgentSelection]"], []);
    // Remarks handlers
    const handleRemarksEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handleRemarksEdit]": (leadId, currentRemarks)=>{
            setRemarksEditing({
                "ManageLeads.useCallback[handleRemarksEdit]": (prev)=>({
                        ...prev,
                        [leadId]: true
                    })
            }["ManageLeads.useCallback[handleRemarksEdit]"]);
            setRemarksValues({
                "ManageLeads.useCallback[handleRemarksEdit]": (prev)=>({
                        ...prev,
                        [leadId]: currentRemarks || ""
                    })
            }["ManageLeads.useCallback[handleRemarksEdit]"]);
        }
    }["ManageLeads.useCallback[handleRemarksEdit]"], []);
    const handleRemarksCancel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handleRemarksCancel]": (leadId)=>{
            setRemarksEditing({
                "ManageLeads.useCallback[handleRemarksCancel]": (prev)=>({
                        ...prev,
                        [leadId]: false
                    })
            }["ManageLeads.useCallback[handleRemarksCancel]"]);
            setRemarksValues({
                "ManageLeads.useCallback[handleRemarksCancel]": (prev)=>({
                        ...prev,
                        [leadId]: ""
                    })
            }["ManageLeads.useCallback[handleRemarksCancel]"]);
        }
    }["ManageLeads.useCallback[handleRemarksCancel]"], []);
    const handleRemarksSave = async (leadId)=>{
        if (!(currentUser === null || currentUser === void 0 ? void 0 : currentUser.userId)) {
            showMessage("error", "User not authenticated.");
            return;
        }
        const remarks = remarksValues[leadId] || "";
        setRemarksLoading((prev)=>({
                ...prev,
                [leadId]: true
            }));
        try {
            const response = await fetchAPI("/api/updateLeadRemarks", {
                method: "PATCH",
                body: {
                    leadId,
                    remarks: remarks.trim(),
                    requesterId: currentUser.userId
                }
            });
            if (response.success) {
                // Update the lead in the local state
                const updatedLeads = leads.map((lead)=>lead._id === leadId ? {
                        ...lead,
                        remarks: remarks.trim()
                    } : lead);
                setLeads(updatedLeads);
                showMessage("success", "Remarks updated successfully!");
                setRemarksEditing((prev)=>({
                        ...prev,
                        [leadId]: false
                    }));
            } else {
                showMessage("error", "Failed to update remarks: ".concat(response.message));
            }
        } catch (error) {
            console.error("Error updating remarks:", error);
            showMessage("error", "Error updating remarks: ".concat(error.message));
        } finally{
            setRemarksLoading((prev)=>({
                    ...prev,
                    [leadId]: false
                }));
        }
    };
    // Reply modal functions
    const handleOpenReplyModal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handleOpenReplyModal]": (lead)=>{
            setReplyingToLead(lead);
            setReplyMessage("");
        }
    }["ManageLeads.useCallback[handleOpenReplyModal]"], []);
    const handleCloseReplyModal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handleCloseReplyModal]": ()=>{
            setReplyingToLead(null);
            setReplyMessage("");
            setReplyLoading(false);
        }
    }["ManageLeads.useCallback[handleCloseReplyModal]"], []);
    const handleSendReply = async ()=>{
        if (!replyMessage.trim()) {
            showMessage("error", "Please enter a message.");
            return;
        }
        if (!(currentUser === null || currentUser === void 0 ? void 0 : currentUser.userId)) {
            showMessage("error", "User not authenticated.");
            return;
        }
        setReplyLoading(true);
        try {
            const response = await fetchAPI("/api/replyToVisitor", {
                method: "POST",
                body: {
                    leadId: replyingToLead._id,
                    message: replyMessage.trim(),
                    senderId: currentUser.userId
                }
            });
            if (response.success) {
                showMessage("success", "Reply sent successfully! The visitor will be notified.");
                handleCloseReplyModal();
            } else {
                showMessage("error", "Failed to send reply: ".concat(response.message));
            }
        } catch (error) {
            console.error("Error sending reply:", error);
            showMessage("error", "An error occurred while sending the reply: ".concat(error.message));
        } finally{
            setReplyLoading(false);
        }
    };
    // Optimized refresh with retry mechanism
    const handleRefresh = async function() {
        let isRetry = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
        if (currentUser === null || currentUser === void 0 ? void 0 : currentUser.userId) {
            if (!isRetry) {
                // Clear both in-memory and persistent caches for fresh data
                visitorsCache.current.clear();
                propertiesCache.current.clear();
                usersCache.current.clear();
                leadsCache.current.clear();
                persistentCache.clear(); // Clear all persistent cache
                setPropertiesLoadComplete(false);
            }
            try {
                await initializeData(currentUser.userId);
                showMessage("success", "Data refreshed successfully!");
            } catch (err) {
                console.error("Refresh failed:", err);
                showMessage("error", "Failed to refresh data. Please try again.");
            }
        }
    };
    // Status display helper
    const getStatusDisplay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[getStatusDisplay]": (status)=>{
            switch(status){
                case "new":
                    return {
                        color: "bg-blue-100 text-blue-800 border-blue-200",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                            size: 14
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1028,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0)),
                        label: "New"
                    };
                case "hold":
                    return {
                        color: "bg-yellow-100 text-yellow-800 border-yellow-200",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                            size: 14
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1034,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0)),
                        label: "On Hold"
                    };
                case "converted":
                    return {
                        color: "bg-green-100 text-green-800 border-green-200",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                            size: 14
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1040,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0)),
                        label: "Converted"
                    };
                case "rejected":
                    return {
                        color: "bg-red-100 text-red-800 border-red-200",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                            size: 14
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1046,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0)),
                        label: "Rejected"
                    };
                default:
                    return {
                        color: "bg-gray-100 text-gray-800 border-gray-200",
                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                            size: 14
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1052,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0)),
                        label: status
                    };
            }
        }
    }["ManageLeads.useCallback[getStatusDisplay]"], []);
    // Check permissions
    const canAssignLeads = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ManageLeads.useMemo[canAssignLeads]": ()=>{
            var _currentUserProfile_roleId, _currentUserProfile_roleId1;
            return currentUserProfile && (((_currentUserProfile_roleId = currentUserProfile.roleId) === null || _currentUserProfile_roleId === void 0 ? void 0 : _currentUserProfile_roleId.roleName) === "admin" || ((_currentUserProfile_roleId1 = currentUserProfile.roleId) === null || _currentUserProfile_roleId1 === void 0 ? void 0 : _currentUserProfile_roleId1.roleName) === "manager");
        }
    }["ManageLeads.useMemo[canAssignLeads]"], [
        currentUserProfile
    ]);
    // Memoized filtered and sorted leads using debounced search
    const filteredAndSortedLeads = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ManageLeads.useMemo[filteredAndSortedLeads]": ()=>{
            let processedLeads = [
                ...leads
            ];
            // Apply search filter with debounced term
            if (debouncedSearchTerm) {
                processedLeads = processedLeads.filter({
                    "ManageLeads.useMemo[filteredAndSortedLeads]": (lead)=>{
                        const visitorData = getVisitorData(lead.visitorId);
                        const propertyData = getPropertyData(lead.propertyId);
                        const visitorName = (visitorData === null || visitorData === void 0 ? void 0 : visitorData.fullName) || "";
                        const visitorPhone = (visitorData === null || visitorData === void 0 ? void 0 : visitorData.mobile) || "";
                        const visitorCity = (visitorData === null || visitorData === void 0 ? void 0 : visitorData.city) || "";
                        const propertyName = (propertyData === null || propertyData === void 0 ? void 0 : propertyData.buildingName) || "";
                        return visitorName.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) || visitorPhone.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) || visitorCity.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) || propertyName.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
                    }
                }["ManageLeads.useMemo[filteredAndSortedLeads]"]);
            }
            // Apply sorting
            if (sortConfig.key !== null) {
                processedLeads.sort({
                    "ManageLeads.useMemo[filteredAndSortedLeads]": (a, b)=>{
                        let aValue, bValue;
                        if (sortConfig.key === "visitorId.fullName") {
                            var _getVisitorData, _getVisitorData1;
                            aValue = ((_getVisitorData = getVisitorData(a.visitorId)) === null || _getVisitorData === void 0 ? void 0 : _getVisitorData.fullName) || "";
                            bValue = ((_getVisitorData1 = getVisitorData(b.visitorId)) === null || _getVisitorData1 === void 0 ? void 0 : _getVisitorData1.fullName) || "";
                        } else if (sortConfig.key === "propertyId.buildingName") {
                            var _getPropertyData, _getPropertyData1;
                            aValue = ((_getPropertyData = getPropertyData(a.propertyId)) === null || _getPropertyData === void 0 ? void 0 : _getPropertyData.buildingName) || "";
                            bValue = ((_getPropertyData1 = getPropertyData(b.propertyId)) === null || _getPropertyData1 === void 0 ? void 0 : _getPropertyData1.buildingName) || "";
                        } else if (sortConfig.key === "assignedAgentId.fullName") {
                            var _a_assignedAgentId, _b_assignedAgentId;
                            aValue = ((_a_assignedAgentId = a.assignedAgentId) === null || _a_assignedAgentId === void 0 ? void 0 : _a_assignedAgentId.fullName) || "";
                            bValue = ((_b_assignedAgentId = b.assignedAgentId) === null || _b_assignedAgentId === void 0 ? void 0 : _b_assignedAgentId.fullName) || "";
                        } else {
                            aValue = a[sortConfig.key] || "";
                            bValue = b[sortConfig.key] || "";
                        }
                        if (aValue < bValue) return sortConfig.direction === "ascending" ? -1 : 1;
                        if (aValue > bValue) return sortConfig.direction === "ascending" ? 1 : -1;
                        return 0;
                    }
                }["ManageLeads.useMemo[filteredAndSortedLeads]"]);
            }
            return processedLeads;
        }
    }["ManageLeads.useMemo[filteredAndSortedLeads]"], [
        leads,
        debouncedSearchTerm,
        sortConfig,
        getVisitorData,
        getPropertyData
    ]);
    // Pagination calculations
    const totalPages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ManageLeads.useMemo[totalPages]": ()=>Math.max(1, Math.ceil(totalItems / pageSize))
    }["ManageLeads.useMemo[totalPages]"], [
        totalItems,
        pageSize
    ]);
    const pageStart = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
    const pageEnd = Math.min(totalItems, currentPage * pageSize);
    // Column sorting
    const requestSort = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[requestSort]": (key)=>{
            setSortConfig({
                "ManageLeads.useCallback[requestSort]": (prevConfig)=>{
                    let direction = "ascending";
                    if (prevConfig.key === key && prevConfig.direction === "ascending") {
                        direction = "descending";
                    }
                    return {
                        key,
                        direction
                    };
                }
            }["ManageLeads.useCallback[requestSort]"]);
        }
    }["ManageLeads.useCallback[requestSort]"], []);
    // Scroll to top helper
    const scrollToTop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[scrollToTop]": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        }
    }["ManageLeads.useCallback[scrollToTop]"], []);
    // Pagination handlers with loading state and scroll to top
    const handlePageSizeChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handlePageSizeChange]": (newSize)=>{
            setPaginationLoading(true);
            setPageSize(Number(newSize));
            setCurrentPage(1);
            scrollToTop();
        }
    }["ManageLeads.useCallback[handlePageSizeChange]"], [
        scrollToTop
    ]);
    const handlePrevPage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handlePrevPage]": ()=>{
            if (currentPage > 1) {
                setPaginationLoading(true);
                setCurrentPage(currentPage - 1);
                scrollToTop();
            }
        }
    }["ManageLeads.useCallback[handlePrevPage]"], [
        currentPage,
        scrollToTop
    ]);
    const handleNextPage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handleNextPage]": ()=>{
            if (currentPage < totalPages) {
                setPaginationLoading(true);
                setCurrentPage(currentPage + 1);
                scrollToTop();
            }
        }
    }["ManageLeads.useCallback[handleNextPage]"], [
        currentPage,
        totalPages,
        scrollToTop
    ]);
    const handlePageClick = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ManageLeads.useCallback[handlePageClick]": (pageNum)=>{
            if (pageNum !== currentPage && pageNum !== '...') {
                setPaginationLoading(true);
                setCurrentPage(pageNum);
                scrollToTop();
            }
        }
    }["ManageLeads.useCallback[handlePageClick]"], [
        currentPage,
        scrollToTop
    ]);
    // Keyboard navigation for pagination (must be after handlers are defined)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ManageLeads.useEffect": ()=>{
            const handleKeyDown = {
                "ManageLeads.useEffect.handleKeyDown": (e)=>{
                    // Only handle if not typing in input/textarea/select
                    if ([
                        'INPUT',
                        'TEXTAREA',
                        'SELECT'
                    ].includes(e.target.tagName)) {
                        return;
                    }
                    // Left arrow - previous page
                    if (e.key === 'ArrowLeft' && currentPage > 1 && !paginationLoading) {
                        e.preventDefault();
                        handlePrevPage();
                    } else if (e.key === 'ArrowRight' && currentPage < totalPages && !paginationLoading) {
                        e.preventDefault();
                        handleNextPage();
                    }
                }
            }["ManageLeads.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "ManageLeads.useEffect": ()=>window.removeEventListener('keydown', handleKeyDown)
            })["ManageLeads.useEffect"];
        }
    }["ManageLeads.useEffect"], [
        currentPage,
        totalPages,
        paginationLoading,
        handlePrevPage,
        handleNextPage
    ]);
    // Generate page numbers for pagination
    const getPageNumbers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ManageLeads.useMemo[getPageNumbers]": ()=>{
            const delta = 2;
            const range = [];
            const rangeWithDots = [];
            let l;
            for(let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++){
                range.push(i);
            }
            if (currentPage - delta > 2) {
                rangeWithDots.push(1, "...");
            } else {
                rangeWithDots.push(1);
            }
            rangeWithDots.push(...range);
            if (currentPage + delta < totalPages - 1) {
                rangeWithDots.push("...", totalPages);
            } else {
                rangeWithDots.push(totalPages);
            }
            return rangeWithDots;
        }
    }["ManageLeads.useMemo[getPageNumbers]"], [
        currentPage,
        totalPages
    ]);
    if (viewingProperty) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$dashboard$2f28$property$292f$PropertyDetails$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            propertyId: viewingProperty,
            onBack: handleBackFromProperty
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
            lineNumber: 1242,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "jsx-875714f1183ed95d" + " " + "p-6 bg-gray-50 min-h-screen pb-16",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-875714f1183ed95d" + " " + "max-w-7xl mx-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-875714f1183ed95d" + " " + "flex justify-between items-center mb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-875714f1183ed95d",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "jsx-875714f1183ed95d" + " " + "text-2xl font-bold text-gray-800",
                                        children: "Manage Leads"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1255,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    currentUserProfile && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "jsx-875714f1183ed95d" + " " + "text-sm text-gray-600 mt-1",
                                        children: [
                                            "Role:",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-875714f1183ed95d" + " " + "font-medium capitalize",
                                                children: roleLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "jsx-875714f1183ed95d" + " " + "inline-flex items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                            className: "animate-spin h-3 w-3 mr-1"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1262,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        "Loading..."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1261,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)) : ((_currentUserProfile_roleId = currentUserProfile.roleId) === null || _currentUserProfile_roleId === void 0 ? void 0 : _currentUserProfile_roleId.roleName) || "Unknown"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1259,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            Object.values(backgroundLoading).some((loading)=>loading) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "jsx-875714f1183ed95d" + " " + "ml-2 text-xs text-blue-600",
                                                children: "• Updating data..."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1272,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1257,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                lineNumber: 1254,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-875714f1183ed95d" + " " + "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setShowSettings(true),
                                        title: "Data Source Settings",
                                        className: "jsx-875714f1183ed95d" + " " + "flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:ring-2 focus:ring-gray-500 transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"], {
                                                size: 16,
                                                className: "mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1285,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            "Settings"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1280,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>handleRefresh(false),
                                        disabled: loading || paginationLoading,
                                        "aria-label": "Refresh data",
                                        className: "jsx-875714f1183ed95d" + " " + "flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                size: 16,
                                                className: "mr-2 ".concat(loading ? "animate-spin" : "")
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1294,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            "Refresh"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1288,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                lineNumber: 1279,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                        lineNumber: 1253,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "alert",
                        className: "jsx-875714f1183ed95d" + " " + "mb-6 p-4 bg-red-50 border border-red-200 rounded-lg animate-slide-in",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-875714f1183ed95d" + " " + "flex items-start",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                    className: "h-5 w-5 text-red-500 mr-3 flex-shrink-0 mt-0.5"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1307,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "jsx-875714f1183ed95d" + " " + "text-red-700 font-medium",
                                            children: error
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1309,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        error.includes('Network') || error.includes('Failed to fetch') ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "jsx-875714f1183ed95d" + " " + "text-red-600 text-sm mt-1",
                                            children: "Check your internet connection and try again."
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1311,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0)) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1308,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setError(null),
                                    "aria-label": "Dismiss error",
                                    className: "jsx-875714f1183ed95d" + " " + "ml-2 text-red-400 hover:text-red-600 transition-colors",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1321,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1316,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1306,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                        lineNumber: 1305,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    success && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "status",
                        className: "jsx-875714f1183ed95d" + " " + "mb-6 p-4 bg-green-50 border border-green-200 rounded-lg animate-slide-in",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-875714f1183ed95d" + " " + "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "flex items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                            className: "h-5 w-5 text-green-500 mr-3"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1331,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "jsx-875714f1183ed95d" + " " + "text-green-700",
                                            children: success
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1332,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1330,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setSuccess(null),
                                    "aria-label": "Dismiss success message",
                                    className: "jsx-875714f1183ed95d" + " " + "ml-2 text-green-400 hover:text-green-600 transition-colors",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1339,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1334,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1329,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                        lineNumber: 1328,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    showSettings && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-875714f1183ed95d" + " " + "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-875714f1183ed95d" + " " + "bg-white rounded-lg shadow-xl p-6 w-full max-w-md animate-scale-in",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "flex justify-between items-center mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "jsx-875714f1183ed95d" + " " + "text-lg font-semibold",
                                            children: "Data Source Settings"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1350,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setShowSettings(false),
                                            className: "jsx-875714f1183ed95d" + " " + "text-gray-400 hover:text-gray-600 transition-colors",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 20
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1355,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1351,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1349,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "space-y-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-875714f1183ed95d",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "jsx-875714f1183ed95d" + " " + "block text-sm font-medium text-gray-700 mb-2",
                                                    children: "Visitors Page Size"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1361,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                    value: dataSources.visitors.size,
                                                    onChange: (e)=>handleDataSourceChange("visitors", "size", e.target.value),
                                                    className: "jsx-875714f1183ed95d" + " " + "w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 50,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "50"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1371,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 100,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "100"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1372,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 200,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "200"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1373,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 500,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "500"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1374,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 1000,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "1000"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1375,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1364,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1360,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-875714f1183ed95d",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "jsx-875714f1183ed95d" + " " + "block text-sm font-medium text-gray-700 mb-2",
                                                    children: "Properties Page Size"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1380,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                    value: dataSources.properties.size,
                                                    onChange: (e)=>handleDataSourceChange("properties", "size", e.target.value),
                                                    className: "jsx-875714f1183ed95d" + " " + "w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 50,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "50"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1394,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 100,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "100"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1395,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 200,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "200"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1396,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 500,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "500"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1397,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 1000,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "1000"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1398,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1383,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1379,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-875714f1183ed95d",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "jsx-875714f1183ed95d" + " " + "block text-sm font-medium text-gray-700 mb-2",
                                                    children: "Users Page Size"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1403,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                    value: dataSources.users.size,
                                                    onChange: (e)=>handleDataSourceChange("users", "size", e.target.value),
                                                    className: "jsx-875714f1183ed95d" + " " + "w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 25,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "25"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1413,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 50,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "50"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1414,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 100,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "100"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1415,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 200,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "200"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1416,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1406,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1402,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1359,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "flex justify-end gap-3 mt-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setShowSettings(false),
                                            className: "jsx-875714f1183ed95d" + " " + "px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors",
                                            children: "Cancel"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1422,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: applyDataSourceSettings,
                                            className: "jsx-875714f1183ed95d" + " " + "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors",
                                            children: "Apply Settings"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1428,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1421,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1348,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                        lineNumber: 1347,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-875714f1183ed95d" + " " + "bg-white rounded-lg shadow p-4 mb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-875714f1183ed95d" + " " + "grid grid-cols-1 md:grid-cols-2 gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-875714f1183ed95d" + " " + "relative",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                className: "absolute left-3 top-2.5 h-4 w-4 text-gray-400"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1443,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                placeholder: "Search by visitor name, phone, or property...",
                                                value: searchTerm,
                                                onChange: (e)=>setSearchTerm(e.target.value),
                                                className: "jsx-875714f1183ed95d" + " " + "pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1444,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            searchTerm !== debouncedSearchTerm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-875714f1183ed95d" + " " + "absolute right-3 top-2.5",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                    className: "h-4 w-4 animate-spin text-gray-400"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1453,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1452,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1442,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-875714f1183ed95d" + " " + "relative",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                                                className: "absolute left-3 top-2.5 h-4 w-4 text-gray-400"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1459,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                value: statusFilter,
                                                onChange: (e)=>setStatusFilter(e.target.value),
                                                className: "jsx-875714f1183ed95d" + " " + "pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        className: "jsx-875714f1183ed95d",
                                                        children: "All Statuses"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1465,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "new",
                                                        className: "jsx-875714f1183ed95d",
                                                        children: "New"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1466,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "hold",
                                                        className: "jsx-875714f1183ed95d",
                                                        children: "On Hold"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1467,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "converted",
                                                        className: "jsx-875714f1183ed95d",
                                                        children: "Converted"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1468,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "rejected",
                                                        className: "jsx-875714f1183ed95d",
                                                        children: "Rejected"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1469,
                                                        columnNumber: 17
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1460,
                                                columnNumber: 15
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1458,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                lineNumber: 1441,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-875714f1183ed95d" + " " + "mt-4 flex justify-between items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-875714f1183ed95d" + " " + "text-sm text-gray-600",
                                        children: [
                                            "Showing ",
                                            pageStart,
                                            "-",
                                            pageEnd,
                                            " of ",
                                            totalItems,
                                            " leads"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1475,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    canAssignLeads && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-875714f1183ed95d" + " " + "text-sm text-green-600 font-medium",
                                        children: "✓ You can assign leads to team members"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1479,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                lineNumber: 1474,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                        lineNumber: 1440,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-875714f1183ed95d" + " " + "bg-white rounded-lg shadow overflow-hidden",
                        children: loading || paginationLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-875714f1183ed95d" + " " + "p-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TableSkeleton, {}, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1490,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                paginationLoading && !loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "mt-4 text-center",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-875714f1183ed95d" + " " + "inline-flex items-center text-sm text-blue-600",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                className: "animate-spin h-4 w-4 mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1494,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            "Loading page ",
                                            currentPage,
                                            "..."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1493,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1492,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1489,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : filteredAndSortedLeads.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-875714f1183ed95d" + " " + "p-8 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                    className: "mx-auto h-12 w-12 text-gray-400 mb-4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1502,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "text-gray-500",
                                    children: searchTerm || statusFilter ? "No leads found matching your criteria." : "No leads available."
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1503,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1501,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-875714f1183ed95d" + " " + "overflow-x-auto",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                className: "jsx-875714f1183ed95d" + " " + "min-w-full divide-y divide-gray-200",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                        className: "jsx-875714f1183ed95d" + " " + "bg-gray-50",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            className: "jsx-875714f1183ed95d",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    onClick: ()=>requestSort("visitorId.fullName"),
                                                    className: "jsx-875714f1183ed95d" + " " + "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors",
                                                    children: [
                                                        "Visitor",
                                                        sortConfig.key === "visitorId.fullName" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-875714f1183ed95d" + " " + "ml-1",
                                                            children: sortConfig.direction === "ascending" ? "↑" : "↓"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1520,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1514,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "jsx-875714f1183ed95d" + " " + "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                                                    children: "Phone & City"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1525,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    onClick: ()=>requestSort("propertyId.buildingName"),
                                                    className: "jsx-875714f1183ed95d" + " " + "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors",
                                                    children: [
                                                        "Property",
                                                        sortConfig.key === "propertyId.buildingName" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-875714f1183ed95d" + " " + "ml-1",
                                                            children: sortConfig.direction === "ascending" ? "↑" : "↓"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1534,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1528,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    onClick: ()=>requestSort("status"),
                                                    className: "jsx-875714f1183ed95d" + " " + "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors",
                                                    children: [
                                                        "Status",
                                                        sortConfig.key === "status" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-875714f1183ed95d" + " " + "ml-1",
                                                            children: sortConfig.direction === "ascending" ? "↑" : "↓"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1545,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1539,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    onClick: ()=>requestSort("assignedAgentId.fullName"),
                                                    className: "jsx-875714f1183ed95d" + " " + "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors",
                                                    children: [
                                                        "Assigned To",
                                                        sortConfig.key === "assignedAgentId.fullName" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-875714f1183ed95d" + " " + "ml-1",
                                                            children: sortConfig.direction === "ascending" ? "↑" : "↓"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1556,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1550,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                canAssignLeads && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "jsx-875714f1183ed95d" + " " + "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                                                    children: "Re-assign Lead"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1562,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "jsx-875714f1183ed95d" + " " + "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                                                    children: "Message"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1566,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "jsx-875714f1183ed95d" + " " + "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                                                    children: "Remarks"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1569,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    className: "jsx-875714f1183ed95d" + " " + "px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider",
                                                    children: "Actions"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1572,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1513,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1512,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                        className: "jsx-875714f1183ed95d" + " " + "bg-white divide-y divide-gray-200",
                                        children: filteredAndSortedLeads.map((lead)=>{
                                            var _lead_assignedAgentId;
                                            const statusDisplay = getStatusDisplay(lead.status);
                                            const visitorData = getVisitorData(lead.visitorId);
                                            const propertyData = getPropertyData(lead.propertyId);
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                className: "jsx-875714f1183ed95d" + " " + "hover:bg-gray-50 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "jsx-875714f1183ed95d" + " " + "px-6 py-4 whitespace-nowrap",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-875714f1183ed95d",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-875714f1183ed95d" + " " + "text-sm font-medium text-gray-900",
                                                                    children: visitorData === null || visitorData === void 0 ? void 0 : visitorData.fullName
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1590,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-875714f1183ed95d" + " " + "text-sm text-gray-500",
                                                                    children: visitorData === null || visitorData === void 0 ? void 0 : visitorData.email
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1593,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1589,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1588,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "jsx-875714f1183ed95d" + " " + "px-6 py-4 whitespace-nowrap",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-875714f1183ed95d",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-875714f1183ed95d" + " " + "text-sm font-medium text-gray-900",
                                                                    children: (visitorData === null || visitorData === void 0 ? void 0 : visitorData.mobile) || "N/A"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1600,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-875714f1183ed95d" + " " + "text-sm text-gray-500",
                                                                    children: (visitorData === null || visitorData === void 0 ? void 0 : visitorData.city) || "N/A"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1603,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1599,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1598,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "jsx-875714f1183ed95d" + " " + "px-6 py-4 whitespace-nowrap text-sm text-gray-900",
                                                        children: (propertyData === null || propertyData === void 0 ? void 0 : propertyData._isLoading) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-875714f1183ed95d" + " " + "flex items-center text-gray-500",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                                    className: "w-4 h-4 mr-2 animate-spin"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1611,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "jsx-875714f1183ed95d" + " " + "text-xs",
                                                                    children: "Loading..."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1612,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1610,
                                                            columnNumber: 29
                                                        }, ("TURBOPACK compile-time value", void 0)) : (propertyData === null || propertyData === void 0 ? void 0 : propertyData._isNotFound) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-875714f1183ed95d" + " " + "text-red-500 text-xs italic",
                                                            children: "Property Not Found"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1615,
                                                            columnNumber: 29
                                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: ()=>handlePropertyClick(lead.propertyId),
                                                                    className: "jsx-875714f1183ed95d" + " " + "text-blue-600 hover:text-blue-700 underline font-medium transition-colors",
                                                                    children: propertyData === null || propertyData === void 0 ? void 0 : propertyData.buildingName
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1620,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                (propertyData === null || propertyData === void 0 ? void 0 : propertyData.propertyType) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-875714f1183ed95d" + " " + "text-xs text-gray-500 capitalize",
                                                                    children: propertyData.propertyType.replace("-", " ")
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1627,
                                                                    columnNumber: 33
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1608,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "jsx-875714f1183ed95d" + " " + "px-6 py-4 whitespace-nowrap",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                value: lead.status,
                                                                onChange: (e)=>handleStatusChange(lead._id, e.target.value, lead.status),
                                                                disabled: statusLoading[lead._id],
                                                                className: "jsx-875714f1183ed95d" + " " + "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ".concat(statusDisplay.color, " cursor-pointer disabled:opacity-50 transition-colors"),
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "new",
                                                                        className: "jsx-875714f1183ed95d",
                                                                        children: "New"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                        lineNumber: 1647,
                                                                        columnNumber: 29
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "hold",
                                                                        className: "jsx-875714f1183ed95d",
                                                                        children: "On Hold"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                        lineNumber: 1648,
                                                                        columnNumber: 29
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "converted",
                                                                        className: "jsx-875714f1183ed95d",
                                                                        children: "Converted"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                        lineNumber: 1649,
                                                                        columnNumber: 29
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                        value: "rejected",
                                                                        className: "jsx-875714f1183ed95d",
                                                                        children: "Rejected"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                        lineNumber: 1650,
                                                                        columnNumber: 29
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                lineNumber: 1635,
                                                                columnNumber: 27
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            statusLoading[lead._id] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                                className: "inline-block ml-2 h-3 w-3 animate-spin"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                lineNumber: 1653,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1634,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "jsx-875714f1183ed95d" + " " + "px-6 py-4 whitespace-nowrap text-sm text-gray-900",
                                                        children: ((_lead_assignedAgentId = lead.assignedAgentId) === null || _lead_assignedAgentId === void 0 ? void 0 : _lead_assignedAgentId.fullName) || "Unassigned"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1656,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    canAssignLeads && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "jsx-875714f1183ed95d" + " " + "px-6 py-4 whitespace-nowrap",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-875714f1183ed95d" + " " + "flex items-center space-x-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                    value: selectedAgents[lead._id] || "",
                                                                    onChange: (e)=>handleAgentSelection(lead._id, e.target.value),
                                                                    disabled: assignLoading[lead._id],
                                                                    className: "jsx-875714f1183ed95d" + " " + "block w-36 p-2 text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-colors",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "",
                                                                            className: "jsx-875714f1183ed95d",
                                                                            children: "Select Agent"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                            lineNumber: 1670,
                                                                            columnNumber: 33
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        users.map((user)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                value: user.userId,
                                                                                className: "jsx-875714f1183ed95d",
                                                                                children: user.fullName
                                                                            }, user.userId, false, {
                                                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                                lineNumber: 1672,
                                                                                columnNumber: 35
                                                                            }, ("TURBOPACK compile-time value", void 0)))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1662,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: ()=>handleAssignLead(lead._id),
                                                                    disabled: !selectedAgents[lead._id] || assignLoading[lead._id],
                                                                    className: "jsx-875714f1183ed95d" + " " + "px-3 py-2 text-white rounded-md text-sm font-medium transition-colors ".concat(!selectedAgents[lead._id] || assignLoading[lead._id] ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"),
                                                                    children: assignLoading[lead._id] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                                        className: "h-4 w-4 animate-spin"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                        lineNumber: 1691,
                                                                        columnNumber: 35
                                                                    }, ("TURBOPACK compile-time value", void 0)) : "Assign"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1677,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1661,
                                                            columnNumber: 29
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1660,
                                                        columnNumber: 27
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "jsx-875714f1183ed95d" + " " + "px-6 py-4 text-sm text-gray-900 max-w-xs",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            title: lead.message,
                                                            className: "jsx-875714f1183ed95d" + " " + "truncate",
                                                            children: lead.message || "No message"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1700,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1699,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "jsx-875714f1183ed95d" + " " + "px-6 py-4 text-sm text-gray-900 min-w-[200px]",
                                                        children: remarksEditing[lead._id] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-875714f1183ed95d" + " " + "flex items-start gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                                    value: remarksValues[lead._id] || "",
                                                                    onChange: (e)=>setRemarksValues((prev)=>({
                                                                                ...prev,
                                                                                [lead._id]: e.target.value
                                                                            })),
                                                                    placeholder: "Enter remarks...",
                                                                    rows: 2,
                                                                    disabled: remarksLoading[lead._id],
                                                                    className: "jsx-875714f1183ed95d" + " " + "w-full border border-gray-300 rounded-md px-2 py-1 text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1707,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "jsx-875714f1183ed95d" + " " + "flex flex-col gap-1",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            onClick: ()=>handleRemarksSave(lead._id),
                                                                            disabled: remarksLoading[lead._id],
                                                                            title: "Save remarks",
                                                                            className: "jsx-875714f1183ed95d" + " " + "p-1 text-white bg-green-600 rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
                                                                            children: remarksLoading[lead._id] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                                                className: "h-4 w-4 animate-spin"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                                lineNumber: 1728,
                                                                                columnNumber: 37
                                                                            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$save$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Save$3e$__["Save"], {
                                                                                size: 14
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                                lineNumber: 1730,
                                                                                columnNumber: 37
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                            lineNumber: 1721,
                                                                            columnNumber: 33
                                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            onClick: ()=>handleRemarksCancel(lead._id),
                                                                            disabled: remarksLoading[lead._id],
                                                                            title: "Cancel",
                                                                            className: "jsx-875714f1183ed95d" + " " + "p-1 text-gray-600 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50 transition-colors",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                                size: 14
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                                lineNumber: 1739,
                                                                                columnNumber: 35
                                                                            }, ("TURBOPACK compile-time value", void 0))
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                            lineNumber: 1733,
                                                                            columnNumber: 33
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1720,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1706,
                                                            columnNumber: 29
                                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "jsx-875714f1183ed95d" + " " + "flex items-start gap-2 group",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    title: lead.remarks || "No remarks",
                                                                    className: "jsx-875714f1183ed95d" + " " + "flex-1 text-sm text-gray-700 break-words",
                                                                    children: lead.remarks ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "jsx-875714f1183ed95d" + " " + "whitespace-pre-wrap",
                                                                        children: lead.remarks
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                        lineNumber: 1750,
                                                                        columnNumber: 35
                                                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-875714f1183ed95d" + " " + "text-gray-400 italic",
                                                                        children: "No remarks"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                        lineNumber: 1754,
                                                                        columnNumber: 35
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1745,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: ()=>handleRemarksEdit(lead._id, lead.remarks),
                                                                    title: "Edit remarks",
                                                                    className: "jsx-875714f1183ed95d" + " " + "opacity-0 group-hover:opacity-100 p-1 text-blue-600 hover:text-blue-700 transition-all",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__["Edit"], {
                                                                        size: 14
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                        lineNumber: 1766,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1759,
                                                                    columnNumber: 31
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1744,
                                                            columnNumber: 29
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1704,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "jsx-875714f1183ed95d" + " " + "px-6 py-4 whitespace-nowrap",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleOpenReplyModal(lead),
                                                            title: "Reply to Visitor",
                                                            className: "jsx-875714f1183ed95d" + " " + "flex items-center px-3 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:ring-2 focus:ring-green-500 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"], {
                                                                    size: 16,
                                                                    className: "mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                                    lineNumber: 1777,
                                                                    columnNumber: 29
                                                                }, ("TURBOPACK compile-time value", void 0)),
                                                                "Reply"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1772,
                                                            columnNumber: 27
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1771,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, lead._id, true, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1584,
                                                columnNumber: 23
                                            }, ("TURBOPACK compile-time value", void 0));
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                        lineNumber: 1577,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                lineNumber: 1511,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1510,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                        lineNumber: 1487,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    replyingToLead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-875714f1183ed95d" + " " + "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-875714f1183ed95d" + " " + "bg-white rounded-lg shadow-xl p-6 w-full max-w-md animate-scale-in",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "flex justify-between items-center mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "jsx-875714f1183ed95d" + " " + "text-lg font-semibold",
                                            children: "Reply to Visitor"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1795,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleCloseReplyModal,
                                            disabled: replyLoading,
                                            className: "jsx-875714f1183ed95d" + " " + "text-gray-400 hover:text-gray-600 transition-colors",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 20
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1801,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1796,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1794,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "jsx-875714f1183ed95d" + " " + "text-sm text-gray-600 mb-2",
                                            children: [
                                                "Replying to:",
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "jsx-875714f1183ed95d" + " " + "font-medium",
                                                    children: (_getVisitorData = getVisitorData(replyingToLead.visitorId)) === null || _getVisitorData === void 0 ? void 0 : _getVisitorData.fullName
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1808,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1806,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "jsx-875714f1183ed95d" + " " + "text-sm text-gray-600",
                                            children: [
                                                "Property:",
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "jsx-875714f1183ed95d" + " " + "font-medium",
                                                    children: (_getPropertyData = getPropertyData(replyingToLead.propertyId)) === null || _getPropertyData === void 0 ? void 0 : _getPropertyData.buildingName
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1814,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1812,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1805,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                    value: replyMessage,
                                    onChange: (e)=>setReplyMessage(e.target.value),
                                    placeholder: "Type your reply message...",
                                    disabled: replyLoading,
                                    className: "jsx-875714f1183ed95d" + " " + "w-full border border-gray-300 rounded-lg px-3 py-2 h-24 resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1820,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "flex justify-end gap-3 mt-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleCloseReplyModal,
                                            disabled: replyLoading,
                                            className: "jsx-875714f1183ed95d" + " " + "px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors",
                                            children: "Cancel"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1829,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: handleSendReply,
                                            disabled: replyLoading || !replyMessage.trim(),
                                            className: "jsx-875714f1183ed95d" + " " + "flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors",
                                            children: [
                                                replyLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                    className: "animate-spin h-4 w-4 mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1842,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                                    size: 16,
                                                    className: "mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1844,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                replyLoading ? "Sending..." : "Send Reply"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1836,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1828,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1793,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                        lineNumber: 1792,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-875714f1183ed95d" + " " + "bg-white rounded-lg shadow mt-6 px-4 py-4 border-t",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-875714f1183ed95d" + " " + "flex flex-col sm:flex-row items-center justify-between gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "text-sm text-gray-600",
                                    children: [
                                        "Showing ",
                                        pageStart,
                                        "-",
                                        pageEnd,
                                        " of ",
                                        totalItems,
                                        " leads",
                                        paginationLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "jsx-875714f1183ed95d" + " " + "ml-2 text-blue-600",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                className: "inline animate-spin h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                lineNumber: 1859,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1858,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1855,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-875714f1183ed95d" + " " + "flex items-center gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-875714f1183ed95d" + " " + "flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "jsx-875714f1183ed95d" + " " + "text-sm text-gray-600",
                                                    children: "Rows per page"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1866,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                    value: pageSize,
                                                    onChange: (e)=>handlePageSizeChange(e.target.value),
                                                    disabled: paginationLoading,
                                                    className: "jsx-875714f1183ed95d" + " " + "border rounded px-2 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 10,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "10"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1873,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 20,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "20"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1874,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 50,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "50"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1875,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: 100,
                                                            className: "jsx-875714f1183ed95d",
                                                            children: "100"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1876,
                                                            columnNumber: 19
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1867,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1865,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "jsx-875714f1183ed95d" + " " + "flex items-center gap-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: handlePrevPage,
                                                    disabled: currentPage === 1 || paginationLoading,
                                                    title: "Previous page (←)",
                                                    "aria-label": "Go to previous page",
                                                    className: "jsx-875714f1183ed95d" + " " + "p-2 border rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1888,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1881,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "jsx-875714f1183ed95d" + " " + "flex items-center gap-1",
                                                    children: getPageNumbers.map((pageNum, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handlePageClick(pageNum),
                                                            disabled: pageNum === "..." || paginationLoading,
                                                            className: "jsx-875714f1183ed95d" + " " + "px-3 py-1.5 text-sm rounded transition-colors ".concat(pageNum === currentPage ? "bg-blue-600 text-white" : pageNum === "..." ? "cursor-default" : paginationLoading ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-100 text-gray-700"),
                                                            children: pageNum
                                                        }, index, false, {
                                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                            lineNumber: 1893,
                                                            columnNumber: 21
                                                        }, ("TURBOPACK compile-time value", void 0)))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1891,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: handleNextPage,
                                                    disabled: currentPage === totalPages || paginationLoading,
                                                    title: "Next page (→)",
                                                    "aria-label": "Go to next page",
                                                    className: "jsx-875714f1183ed95d" + " " + "p-2 border rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                        lineNumber: 1919,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                                    lineNumber: 1912,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                            lineNumber: 1880,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                                    lineNumber: 1864,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                            lineNumber: 1854,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                        lineNumber: 1853,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
                lineNumber: 1251,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                id: "875714f1183ed95d",
                children: "@keyframes fade-in{0%{opacity:0}to{opacity:1}}@keyframes scale-in{0%{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}@keyframes slide-in{0%{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}.animate-fade-in.jsx-875714f1183ed95d{animation:.2s ease-out fade-in}.animate-scale-in.jsx-875714f1183ed95d{animation:.2s ease-out scale-in}.animate-slide-in.jsx-875714f1183ed95d{animation:.3s ease-out slide-in}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/dashboard/(leads)/ManageLeads.js",
        lineNumber: 1250,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(ManageLeads, "Du63vvQnI1Kp5CAKpOmx3wirCT0=", false, function() {
    return [
        useDebounce
    ];
});
_c1 = ManageLeads;
const __TURBOPACK__default__export__ = ManageLeads;
var _c, _c1;
__turbopack_context__.k.register(_c, "TableSkeleton");
__turbopack_context__.k.register(_c1, "ManageLeads");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
"[project]/src/components/dashboard/(leads)/AssignLeads.js [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": ()=>__TURBOPACK__default__export__
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
"use client";
;
;
const AssignLeads = ()=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            children: "This section is for future development purposes."
        }, void 0, false, {
            fileName: "[project]/src/components/dashboard/(leads)/AssignLeads.js",
            lineNumber: 9,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/dashboard/(leads)/AssignLeads.js",
        lineNumber: 8,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = AssignLeads;
const __TURBOPACK__default__export__ = AssignLeads;
var _c;
__turbopack_context__.k.register(_c, "AssignLeads");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_components_dashboard_%28leads%29_9b4e2f75._.js.map
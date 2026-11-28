/**
 * The roadmap page (/roadmap/) and the blog's "what's happening" strip.
 *
 * Every item is backed by the docs: `shipped` items by the page that documents
 * them, `planned` items by a **Planned** note (a decided design that is not
 * built yet: src/pages/docs/reference/index.mdx), `gap` items by a "Not
 * supported yet" / "Not yet available" note. When a release ships a planned
 * item, move it to `shipped` in the PR that documents it, with `since`.
 */

export type RoadmapStatus = 'shipped' | 'planned' | 'gap';

export type RoadmapArea = 'language' | 'std' | 'packages' | 'tooling' | 'platforms';

/**
 * Where Velt is heading: long-term goals, each with what is already in place.
 * These are directions, not promises with dates: the Planned list below is
 * what is decided.
 */
export interface Direction {
    title: string;
    why: string;
    /** What already exists toward it, shipped and documented. */
    inPlace: { text: string; href: string }[];
    /** The issue or page that tracks it. */
    track?: { label: string; href: string };
}

export const DIRECTIONS: Direction[] = [
    {
        title: 'Frontend frameworks, compiled',
        why: 'Run the TypeScript UI frameworks people already use: server rendering compiled to native code, with HTML the framework’s own client hydrates. sigx (the framework this site is built with) and Hono render byte for byte as they do on Node; Vue, Solid and React come next.',
        inPlace: [
            { text: 'TSX with TypeScript’s automatic runtime', href: '/docs/reference/tsx/' },
            { text: 'lib.dom’s types for code shared with the browser', href: '/docs/reference/types/#object-built-ins' },
            { text: 'Default exports, decorators and operators', href: '/docs/reference/modules/#default-exports' },
        ],
        track: { label: 'velt-lang/velt#2250', href: 'https://github.com/velt-lang/velt/issues/2250' },
    },
    {
        title: 'No Rust runtime: everything in Velt',
        why: 'Move what is still written in Rust inside the runtime into the standard library, on public APIs any package can use, so it is readable, portable and as fast as what it replaces. What stays native is C, reached through `declare c`: libc and the allocator. Nearly done: the runtime’s networking is gone, and tokio leaves it next.',
        inPlace: [
            { text: 'The async executor and its event loop in Velt (next release)', href: '/docs/reference/async/' },
            { text: 'Crypto, TLS and compression written in Velt', href: '/docs/std/crypto/' },
            { text: 'Regular expressions in Velt, with JavaScript’s syntax and results (next release)', href: '/docs/std/text/regex/' },
            { text: 'redis and postgres in plain Velt; sqlite through declare c', href: '/docs/packages/' },
        ],
        track: { label: 'velt-lang/velt#2196', href: 'https://github.com/velt-lang/velt/issues/2196' },
    },
    {
        title: 'Builds that compile only your code',
        why: 'The standard library and each package are checked and compiled once per machine, or shipped prebuilt, so a build does only the program’s own code and stays fast as more of the standard library moves into Velt.',
        inPlace: [
            { text: 'A build cache shared by every project', href: '/docs/tooling/cli/' },
            { text: '`velt cache warm` compiles the standard library ahead of time', href: '/docs/tooling/cli/#build-cache' },
        ],
        track: { label: 'velt-lang/velt#2943', href: 'https://github.com/velt-lang/velt/issues/2943' },
    },
    {
        title: 'Actors and distributed services',
        why: 'Host an actor runtime in Velt: a port of `@sigx/actors` (virtual activation, one call at a time per actor, actor-to-actor calls, sigx’s HTTP wire protocol) runs today, sharded one task per core, and the bugs it found are fixed one by one.',
        inPlace: [
            { text: 'Tasks across every core', href: '/docs/reference/async/#tasks' },
            { text: 'Shared values between tasks', href: '/docs/reference/async/#sharedx' },
        ],
        track: { label: 'velt-lang/velt#182', href: 'https://github.com/velt-lang/velt/issues/182' },
    },
    {
        title: 'AI and numeric workloads',
        why: 'Make Velt a good place to run models and number-heavy code: compact number types, SIMD that maps to the hardware, and C libraries when a kernel already exists.',
        inPlace: [
            { text: '`f16` and `bf16`, and `velt/half` for bulk conversion', href: '/docs/std/half/' },
            { text: 'int8 and 16-bit dot products, fused multiply-add', href: '/docs/std/simd/' },
            { text: 'Any C library through `declare c`', href: '/docs/reference/c-interop/' },
        ],
    },
    {
        title: 'GUIs and user interfaces',
        why: 'Build interfaces in Velt, from the web to the desktop: the same components and TSX, rendered by a framework or a native toolkit.',
        inPlace: [
            { text: 'TSX and JSX providers', href: '/docs/std/jsx/' },
            { text: 'WebAssembly for the browser and JavaScript hosts', href: '/docs/tooling/webassembly/' },
            { text: 'C toolkits are one `declare c` away', href: '/docs/book/native-packages/' },
        ],
    },
];

export interface RoadmapItem {
    title: string;
    detail: string;
    area: RoadmapArea;
    status: RoadmapStatus;
    /** The release it shipped in (shipped items). */
    since?: string;
    /** The docs page that documents it, or its Planned / Not yet note. */
    href: string;
}

export const AREAS: Record<RoadmapArea, string> = {
    language: 'Language',
    std: 'Standard library',
    packages: 'Packages',
    tooling: 'Tooling',
    platforms: 'Platforms',
};

export const ROADMAP: RoadmapItem[] = [
    // Planned: decided designs, not built yet.
    {
        title: 'Reference cycles: `weak` and a cycle collector',
        detail: 'Cycles are freed as in Node. A collector confined to the types that can form cycles runs automatically: in the standard library, synchronous, never pausing another task, and held to the same benchmarks as everything else. `weak` fields and variables (`parent: weak Node | null`), the opt-out, are in the compiler for the next release; the collector is in progress.',
        area: 'language', status: 'planned', href: '/docs/book/memory/',
    },
    {
        title: 'Extensions scoped to their modules',
        detail: 'An `extend` block visible only in the modules that import it, and `static readonly` constants in extensions.',
        area: 'language', status: 'planned', href: '/docs/reference/modules/',
    },
    {
        title: '`JSON.parse` into `any`',
        detail: 'Parse JSON of unknown shape into `any`, then convert it to an interface type when you know what it is.',
        area: 'language', status: 'planned', href: '/docs/reference/types/',
    },
    {
        title: 'Disposable network handles',
        detail: 'Sockets and listeners in `velt/net` become classes you can hold with `using`, so they close at the end of a block.',
        area: 'std', status: 'planned', href: '/docs/std/net/',
    },
    {
        title: 'Streamed uploads in `fetch`',
        detail: 'Send a request body as a stream instead of building it in memory first.',
        area: 'std', status: 'planned', href: '/docs/std/net/http/',
    },
    {
        title: 'Official packages under `velt/`',
        detail: 'Official packages add modules under `velt/`, as the standard library does: `http-server` becomes `velt/http/server`, so an import names the API, not where it is installed.',
        area: 'packages', status: 'planned', href: '/docs/packages/',
    },
    {
        title: '`Intl`, every locale and time zone',
        detail: 'Node’s full-ICU behaviour, with the locale and time zone chosen at run time. Written in the standard library from CLDR and tz data, loaded only when a program uses it: programs that don’t pay nothing. Today `localeCompare` uses the CLDR root collation and numbers print in en-US.',
        area: 'std', status: 'planned', href: '/docs/book/ts-developers/',
    },
    {
        title: '`fetch` through the environment’s proxy by default',
        detail: '`HTTPS_PROXY`, `HTTP_PROXY` and `NO_PROXY` apply to `fetch` without opting in. In the next release they apply with `NODE_USE_ENV_PROXY=1`, as in Node 22, or through `fetch`’s `proxy` option; the default is in progress.',
        area: 'std', status: 'planned', href: '/docs/std/net/http/',
    },

    // Gaps: known, not designed yet.
    {
        title: 'A public package registry',
        detail: 'Today packages come from git, a path, or a registry you run yourself (`velt registry serve`). The public one will reserve root names for their owners instead of `@scopes`.',
        area: 'packages', status: 'gap', href: '/docs/tooling/packages/',
    },
    {
        title: 'Windows on Arm',
        detail: 'Executables for Windows arm64 are built but haven’t been run on the hardware yet.',
        area: 'platforms', status: 'gap', href: '/docs/tooling/platforms/',
    },
    {
        title: 'Web streams: writing and piping',
        detail: '`WritableStream`, `TransformStream`, `pipeTo` and `pipeThrough`. `ReadableStream` works today.',
        area: 'std', status: 'gap', href: '/docs/std/io/streams/',
    },
    {
        title: 'Packaged support for more editors',
        detail: 'VS Code has an extension. Any editor that can start `velt lsp` works today, without packaging.',
        area: 'tooling', status: 'gap', href: '/docs/tooling/editors/',
    },

    // Shipped (newest first). Merged but not released yet: `since` names the month.
    {
        title: 'TLS written entirely in Velt',
        detail: '`fetch` over https, `connectTls` and `listenTls` run on a TLS 1.3 and 1.2 stack in Velt that verifies certificate chains, with RSA, P-256, P-384 and Ed25519 keys. No Rust TLS library is left.',
        area: 'std', status: 'shipped', since: 'November 2026, next release', href: '/docs/std/net/',
    },
    {
        title: 'Async runtime and regular expressions in Velt',
        detail: 'The executor and event loop every program runs on (epoll, kqueue, and Windows’ AFD), and a regex engine with JavaScript’s syntax and results, are standard-library code now.',
        area: 'std', status: 'shipped', since: 'November 2026, next release', href: '/docs/reference/async/',
    },
    {
        title: 'Any C library through `declare c`',
        detail: 'Declare C functions, constants and structs and call them from `unsafe` code, checked against the C headers with a pinned zig as the C toolchain. `sqlite` uses it; `allowNative` decides which packages may.',
        area: 'packages', status: 'shipped', since: '0.6.0', href: '/docs/reference/c-interop/',
    },
    {
        title: 'JavaScript hosts and Cloudflare Workers',
        detail: '`declare host` functions, `fetch` through the host, and `velt build --host host-cloudflare` for the same `http-server` program.',
        area: 'platforms', status: 'shipped', since: '0.6.0', href: '/docs/reference/host-functions/',
    },
    {
        title: 'Operators, decorators and default exports',
        detail: 'Operator methods on your own types, typed compile-time decorators, and `export default` as in TypeScript.',
        area: 'language', status: 'shipped', since: '0.6.0', href: '/docs/reference/decorators/',
    },
    {
        title: '`f16` and `bf16`',
        detail: 'Two-byte floats that compute as `number`, like `Float16Array`, with `velt/half` and 16-bit SIMD.',
        area: 'language', status: 'shipped', since: '0.6.0', href: '/docs/reference/types/#f16-and-bf16',
    },
    {
        title: 'Crypto, TLS and compression in Velt',
        detail: 'X25519, ChaCha20-Poly1305, AES-GCM and P-256 in `velt/crypto`, `startTls`, and gzip, deflate and Brotli encoders.',
        area: 'std', status: 'shipped', since: '0.6.0', href: '/docs/std/crypto/',
    },
    {
        title: 'Objects are references, like JavaScript',
        detail: 'Objects, arrays, maps and closures are shared references. `.clone()` makes a deep copy. No more “use of moved value”.',
        area: 'language', status: 'shipped', since: '0.5.0', href: '/docs/reference/memory/',
    },
    {
        title: 'A standard library at import paths',
        detail: 'Every module at `velt/<area>/<module>`, each with its own page.',
        area: 'std', status: 'shipped', since: '0.5.0', href: '/docs/std/',
    },
    {
        title: 'Packages for databases and the web server',
        detail: '`sqlite`, `postgres`, `redis` and `http-server`, from git, a path or a registry, with git and workspace dependencies.',
        area: 'packages', status: 'shipped', since: '0.5.0', href: '/docs/packages/',
    },
    {
        title: 'Programs start at the top',
        detail: 'Top-level statements run as the program, with top-level `await`, as in Node. No `main()` needed.',
        area: 'language', status: 'shipped', since: '0.5.0', href: '/docs/book/getting-started/',
    },
    {
        title: 'A build cache shared by every project',
        detail: 'Nothing is compiled twice; `velt cache warm` compiles the standard library ahead of time.',
        area: 'tooling', status: 'shipped', since: '0.5.0', href: '/docs/tooling/cli/',
    },
    {
        title: 'TSX for server-side rendering',
        detail: 'JSX in `.tsx` files, rendered by the `velt/jsx` provider.',
        area: 'language', status: 'shipped', href: '/docs/reference/tsx/',
    },
    {
        title: '`WeakRef`, `WeakMap` and `WeakSet`',
        detail: 'They work as in JavaScript and let go of their targets the moment the last strong reference goes.',
        area: 'language', status: 'shipped', href: '/docs/std/prelude/',
    },
    {
        title: '`new Promise(...)` and logical assignment',
        detail: '`new Promise`, `Promise.withResolvers()`, and `??=`, `||=`, `&&=`, as in JavaScript.',
        area: 'language', status: 'shipped', href: '/docs/book/ts-developers/',
    },
    {
        title: 'Hot swap with `velt dev`',
        detail: 'Changed functions are swapped into the running program, which keeps its memory, connections and tasks.',
        area: 'tooling', status: 'shipped', href: '/docs/tooling/dev/',
    },
    {
        title: 'Linux, macOS, Windows and WebAssembly',
        detail: 'Native executables for each, and cross-compiling from any of them.',
        area: 'platforms', status: 'shipped', href: '/docs/tooling/platforms/',
    },
];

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
        why: 'Run the TypeScript UI frameworks people already use, starting with sigx (the framework this site is built with): server rendering compiled to native code, with the same components the browser runs.',
        inPlace: [
            { text: 'TSX with TypeScript’s automatic runtime', href: '/docs/reference/tsx/' },
            { text: 'lib.dom’s types for code shared with the browser', href: '/docs/reference/types/#object-built-ins' },
            { text: 'Default exports, decorators and operators', href: '/docs/reference/modules/#default-exports' },
        ],
        track: { label: 'velt-lang/velt#379', href: 'https://github.com/velt-lang/velt/issues/379' },
    },
    {
        title: 'A standard library in pure Velt',
        why: 'Move what is still written in Rust inside the runtime into Velt, on public APIs any package can use, so the standard library is readable, portable and as fast as what it replaces.',
        inPlace: [
            { text: 'Crypto, TLS and compression written in Velt', href: '/docs/std/crypto/' },
            { text: 'WebSockets and BTreeMap in Velt', href: '/docs/std/collections/' },
            { text: 'redis in plain Velt; sqlite through declare c', href: '/docs/packages/' },
        ],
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
        title: 'Extensions scoped to their modules',
        detail: 'An `extend` block visible only in the modules that import it, and `static readonly` constants in extensions.',
        area: 'language', status: 'planned', href: '/docs/reference/modules/',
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

    // Gaps: known, not designed yet.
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

    // Shipped (newest first).
    {
        title: 'Every error is an `Error`',
        detail: '`catch (e)` gives an `Error`, `instanceof` tells them apart, and a cast that fails or a missing member is an error a `catch` takes.',
        area: 'language', status: 'shipped', since: '0.7.0', href: '/docs/book/errors/',
    },
    {
        title: '`any` as in JavaScript',
        detail: '`JSON.parse(text)` gives an `any`, and members, calls, loops and operators on one do what Node does. A value is checked where it enters typed code.',
        area: 'language', status: 'shipped', since: '0.7.0', href: '/docs/reference/types/#any-and-unknown',
    },
    {
        title: 'A public package registry',
        detail: '`velt add` and `velt publish` use registry.veltpm.com, and a project can name a registry of its own.',
        area: 'packages', status: 'shipped', since: '0.7.0', href: '/docs/tooling/packages/',
    },
    {
        title: 'Reference cycles are freed',
        detail: 'A small collector in each task frees objects that refer to each other, and `weak` fields let go at once.',
        area: 'language', status: 'shipped', since: '0.7.0', href: '/docs/reference/memory/#reference-cycles',
    },
    {
        title: '`velt dev` keeps the state',
        detail: 'A saved function is in the running program at once, and module variables, connections and caches stay.',
        area: 'tooling', status: 'shipped', since: '0.7.0', href: '/docs/book/hot-reload/',
    },
    {
        title: 'Any C library through `declare c`',
        detail: 'Declare C functions, constants and structs and call them from `unsafe` code, checked against the C headers. `sqlite` uses it; `allowNative` decides which packages may.',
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

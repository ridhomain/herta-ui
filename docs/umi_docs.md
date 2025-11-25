

# **The Enterprise Frontend Stack: A Comprehensive Technical Reference for UmiJS 4, Ant Design 6, and Ant Design Pro (2025 Edition)**

## **1\. Architectural Foundations of the Modern Enterprise Stack**

In the contemporary landscape of enterprise-grade web application development, the convergence of UmiJS, Ant Design, and Ant Design Pro has established a dominant architectural paradigm. As of late 2025, this ecosystem has matured significantly, transitioning from the fragmented plugin configurations of the early 2020s into a streamlined, performance-oriented stack. This evolution addresses the rigorous demands of complex backend management systems, data-heavy dashboards, and scalable B2B platforms. The architecture is characterized by a shift towards "convention over configuration," simplified state management through hooks, and a robust plugin system that abstracts build complexity.

### **1.1 The "Max" Philosophy in UmiJS 4**

UmiJS 4 represents a paradigm shift in how React meta-frameworks approach enterprise complexity. Unlike its predecessors, which required developers to manually assemble a constellation of plugins to achieve standard functionality, UmiJS 4 introduces the concept of the **Umi Max** instance. This is not merely a template but a strictly governed preset that consolidates the most critical architectural decisions required for large-scale software development.  
The core philosophy of UmiJS is **extensibility combined with completeness**. While frameworks like Next.js focus heavily on the public-facing web (Edge rendering, SEO), Umi positions itself as the definitive solution for "PC-side" enterprise applications where long-lived sessions, complex client-side state, and rich interactivity are paramount.1 The "Max" preset integrates routing, data flow, permission management, and micro-frontend capabilities directly into the core, ensuring that the foundational plumbing of an application is standardized across teams and projects.2

#### **1.1.1 Lifecycle and Plugin Architecture**

The architecture of UmiJS is fundamentally plugin-driven. Every feature, from the development server to the build process, functions as a plugin. This design allows for extreme decoupling; the core framework essentially acts as a plugin runner. The lifecycle of a Umi application proceeds through distinct phases:

1. **Environment Setup & Config Resolution:** The system reads .umirc.ts or config/config.ts to determine build-time settings, resolving environment variables and merging configuration layers.3  
2. **Plugin Registration:** Umi loads internal plugins (preset-umi) and external plugins defined in package.json.4  
3. **Route Generation:** The framework analyzes the file system (convention-based) or the configuration array to build a comprehensive routing table, injecting layout wrappers and permission guards.5  
4. **Temporary File Generation:** A .umi directory is generated, serving as the actual entry point for the application. This "shadow file" strategy allows Umi to inject code dynamically based on enabled plugins without modifying user source code.  
5. **Bundling:** The application is packaged using Webpack 5, enhanced by the MFSU (Module Federation Speed Up) engine.6

### **1.2 Ant Design Pro: The Scaffolding Layer**

Ant Design Pro serves as the higher-level scaffolding that binds Umi and Ant Design together. It is often mischaracterized as a simple template; however, it is more accurately described as a design methodology implemented through code. It introduces **ProComponents**, a set of "heavy components" (@ant-design/pro-components) that abstract away the repetitive boilerplate of connecting UI elements to data sources.7  
By late 2025, Ant Design Pro has evolved to fully embrace the Umi 4 architecture. The integration is so tight that features like the application layout (ProLayout) are now configured directly within Umi's runtime configuration (app.tsx), rather than existing as standalone components within the render tree.8 This architectural decision centralizes global UI concerns, allowing for dynamic injection of user data, permissions, and theming settings before the React component tree is fully mounted.

### **1.3 Comparison with Competing Architectures**

To understand the placement of the Umi/AntD stack, it is necessary to compare it with other prevailing architectures in 2025\.

| Feature | UmiJS 4 (Max) | Next.js 15 (App Router) | Vite \+ React Router | Refine |
| :---- | :---- | :---- | :---- | :---- |
| **Primary Use Case** | Enterprise Admin Panels, CSR | Public Web, SEO, SSR | Lightweight SPA | CRUD-heavy Internal Tools |
| **Routing Strategy** | Config-based or Convention | File-system (Nested Folders) | Code-based | Headless / Component-based |
| **Data Fetching** | useRequest (Hooks) | Server Actions / Fetch | react-query / swr | Data Provider Hooks |
| **State Management** | useModel (Atomic) | Context / External Libs | External Libs | React Query (Implicit) |
| **Build Engine** | Webpack 5 \+ MFSU | Turbopack | ESBuild / Rollup | Vite |
| **Learning Curve** | Moderate (Opinionated) | High (Server Components) | Low (Unopinionated) | Moderate (Abstraction Heavy) |

Analysis of Trade-offs:  
While Next.js dominates the consumer web, UmiJS maintains a stronghold in the enterprise sector due to its opinionated nature regarding state and permissions.1 Next.js's move to React Server Components (RSC) introduces complexity that is often unnecessary for authenticated, client-heavy dashboards.9 Conversely, Refine offers a higher level of abstraction for CRUD operations specifically but forces developers into a specific data provider pattern that can be restrictive for complex, non-standard business logic.10 Umi strikes a balance, providing the build tools and routing structure while leaving the specific implementation of business logic relatively flexible via the plugin architecture.  
---

## **2\. The UmiJS 4 Build Engine and Performance**

The performance of the development environment is a critical factor for enterprise teams. Large-scale dashboards often contain thousands of modules, leading to sluggish start times and slow Hot Module Replacement (HMR) in traditional Webpack setups. UmiJS 4 addresses this through a sophisticated build engine optimized for scale.

### **2.1 MFSU: Module Federation Speed Up**

A critical innovation in Umi v4 is **MFSU (Module Federation Speed Up)**. Traditional bundlers recompile the entire dependency graph or rely on heavy caching mechanisms that can become stale. MFSU leverages Webpack 5's Module Federation feature to fundamentally alter how dependencies are handled during development.6

#### **2.1.1 Technical Mechanism**

MFSU decouples application source code from node\_modules dependencies.

1. **Dependency Analysis:** Upon startup (umi dev), Umi scans the project's import statements to identify all third-party dependencies.  
2. **Pre-bundling:** These dependencies are compiled into a separate "Remote" application using esbuild (for speed) or Webpack. This bundle is cached in node\_modules/.cache/mfsu.3  
3. **Federation:** The application source code is compiled as a "Host" application that consumes these dependencies as federated modules.  
4. **Runtime Execution:** When the browser loads the application, dependencies are served from the pre-built cache.

#### **2.1.2 Performance Impact**

The impact of MFSU is that the build time for the application code becomes independent of the size of the dependency tree. HMR remains nearly instantaneous (O(1) complexity) because changing a source file does not trigger a recompilation of the massive vendor bundle. Benchmarks suggest that for projects with over 1000 modules, MFSU can reduce dev server startup time from minutes to seconds.6  
By 2025, MFSU has matured to handle complex edge cases that plagued earlier versions, such as circular dependencies, CSS injection order, and export star (export \* from) syntax issues.11 It provides a robust alternative to Vite, offering similar speed benefits while maintaining full compatibility with the rich ecosystem of Webpack loaders and plugins that enterprise legacy code often relies on.

### **2.2 Configuration Deep Dive**

Umi's build behavior is controlled via config/config.ts or .umirc.ts. The configuration surface is vast, allowing for granular control over the build artifacts.

#### **2.2.1 Build-Time Configuration**

The defineConfig helper ensures type safety for configuration objects.

TypeScript

// config/config.ts  
import { defineConfig } from 'umi';

export default defineConfig({  
  // Enable hashing for cache busting in production  
  hash: true,  
  // Compatibility targets (e.g., strictly modern browsers)  
  targets: {  
    chrome: 80,  
    firefox: 78,  
    safari: 14,  
    edge: 88,  
  },  
  // Module Federation Speed Up configuration  
  mfsu: {  
    strategy: 'normal', // 'normal' or 'eager' for different caching strategies  
  },  
  // Code splitting strategy  
  codeSplitting: {  
    jsStrategy: 'granularChunks', // Optimized chunking for HTTP/2  
  },  
  // Alias configuration for cleaner imports  
  alias: {  
    '@': '/src',  
    'components': '/src/components',  
  },  
  // Proxy configuration for local development  
  proxy: {  
    '/api': {  
      target: 'http://backend-api.enterprise.internal',  
      changeOrigin: true,  
      pathRewrite: { '^/api': '' },  
    },  
  },  
  // Ant Design specific theme overrides (Less variables in v4/v5 compat, mostly token based in v6)  
  theme: {  
    'primary-color': '\#1890FF',  
  },  
});

.3

#### **2.2.2 Code Quality and Linting**

Umi Max integrates a unified linting solution to enforce code quality standards across large teams. This integration wraps ESLint and Stylelint, providing a stable set of rules that prevent "linting drift" where different developers have slightly different configurations. The umi lint command executes these checks, and integration with lint-staged and husky is supported out-of-the-box to prevent bad commits.13

### **2.3 Deployment Optimizations**

For production deployment, Umi executes a full Webpack build. However, it optimizes this process through several mechanisms:

* **Automatic Split Chunks:** Umi 4 defaults to page-level code splitting. Each route is bundled into its own chunk, ensuring that users only download the JavaScript required for the current view.14  
* **Modern Mode:** By configuring targets, developers can opt out of transpiling for legacy browsers (IE11), significantly reducing bundle size and parsing overhead for modern clients.  
* **Asset Fingerprinting:** Content hashing ensures that long-term caching strategies can be aggressively applied by CDNs/Nginx.

---

## **3\. Routing and Layouts Architecture**

The routing system in UmiJS 4 serves as the central nervous system of the application. It goes beyond simple URL mapping to handle layout composition, permission guarding, and data pre-fetching.

### **3.1 Configuration-Based Routing vs. Convention**

While Umi supports file-system routing (similar to Next.js Pages router), **configuration-based routing** is the industry standard for enterprise applications built with Umi. This approach enables a centralized view of the application structure, which is essential for maintaining complex permission hierarchies and menu structures.

#### **3.1.1 Route Configuration Structure**

Routes are defined in config/routes.ts and exported as an array. The structure allows for infinite nesting, which directly correlates to nested UI layouts.

TypeScript

// config/routes.ts  
export default,  
  },  
  {  
    path: '/',  
    redirect: '/dashboard',  
  },  
  {  
    path: '/dashboard',  
    name: 'Dashboard', // Displayed in Sidebar  
    icon: 'dashboard', // Ant Design Icon name  
    access: 'canReadDashboard', // Permission guard key  
    component: './Dashboard',  
    routes:,  
  },  
  {  
    path: '/admin',  
    name: 'Administration',  
    icon: 'crown',  
    access: 'canAccessAdmin',  
    routes: \[  
      {   
        path: '/admin/users',   
        component: './Admin/UserList',  
        name: 'User Management'   
      },  
    \],  
  },  
  {  
    component: './404', // Fallback for unmatched routes  
  },  
\];

.5  
This configuration object drives three distinct systems simultaneously:

1. **React Router:** Generates the actual route definitions and nested \<Outlet /\> structures.  
2. **ProLayout:** Automatically generates the Sidebar Menu, Header Menu, and Breadcrumbs based on the name and icon properties.  
3. **Access Plugin:** Wraps routes in authorization guards based on the access property.

### **3.2 Runtime Layout Configuration**

The src/app.tsx file exports a layout function that configures the runtime behavior of the application shell. This is where dynamic data (like the current user's name and avatar) is injected into the static layout structure defined in the config.8

TypeScript

// src/app.tsx  
import { RunTimeLayoutConfig } from '@umijs/max';  
import { history, Link } from '@umijs/max';  
import RightContent from '@/components/RightContent';  
import Footer from '@/components/Footer';

export const layout: RunTimeLayoutConfig \= ({ initialState }) \=\> {  
  return {  
    title: 'Enterprise Portal',  
    logo: '/logo.svg',  
      
    // Inject the user's avatar into the header  
    avatarProps: {  
      src: initialState?.currentUser?.avatar,  
      title: initialState?.currentUser?.name,  
      render: (\_, dom) \=\> {  
        return \<Dropdown menu={{ items: userMenu }}\>{dom}\</Dropdown\>;  
      },  
    },

    // Custom rendering for the right side of the header  
    rightContentRender: () \=\> \<RightContent /\>,  
      
    // Custom footer rendering  
    footerRender: () \=\> \<Footer /\>,

    // Lifecycle hook for page changes (e.g., enforcing auth)  
    onPageChange: () \=\> {  
      const { location } \= history;  
      // Redirect to login if user is not authenticated and not on a whitelist page  
      if (\!initialState?.currentUser && location.pathname\!== '/user/login') {  
        history.push('/user/login');  
      }  
    },

    // Menu configuration  
    menu: {  
      locale: true, // Enable i18n for menu items  
    },  
  };  
};

.8

### **3.3 Internationalization (i18n) Implementation**

Global applications require robust internationalization. Umi's plugin-locale integrates react-intl deeply into the system.

* **Locale Files:** Translations are stored in src/locales/ (e.g., zh-CN.ts, en-US.ts).  
* **Key Conventions:** To automatically translate menu items generated by ProLayout, the keys in the locale files must match the format menu.\[route.name\]. For example, if a route has name: 'dashboard', the locale file should contain {'menu.dashboard': 'Dashboard'}.  
* **Usage:** Developers use the useIntl hook or \<FormattedMessage /\> component to render text. The setLocale function allows for dynamic language switching without a page reload.16

---

## **4\. Ant Design v6 Design System**

Released in late 2025, Ant Design v6 represents a significant technical overhaul. While maintaining the visual consistency that enterprise users rely on, the underlying styling engine has shifted to improve performance and compatibility with modern React features.

### **4.1 The Shift to CSS Variables and Design Tokens**

Previous versions of Ant Design relied on Less variables (v4) or a runtime CSS-in-JS solution (v5). Ant Design v6 adopts a hybrid approach that leans heavily on native **CSS Variables (Custom Properties)**.

* **Motivation:** CSS variables reduce the JavaScript execution time required to calculate and inject styles, which was a bottleneck in v5. This change also aligns better with Server Components, enabling "zero-runtime" style extraction.18  
* **Design Tokens:** The system is built on a three-tier token architecture:  
  1. **Seed Tokens:** Fundamental values (e.g., colorPrimary, fontSizeBase). Changing these cascades through the entire system.  
  2. **Map Tokens:** Derivative values used for specific contexts (e.g., colorBgContainer, colorError).  
  3. **Alias Tokens:** High-level abstractions mapping directly to component properties.

#### **4.1.1 ConfigProvider Implementation**

The ConfigProvider component is the centralized theme controller. It uses the theme prop to override tokens globally.

TypeScript

import { ConfigProvider, theme } from 'antd';

const App \= () \=\> (  
  \<ConfigProvider  
    theme={{  
      // Algorithm: Switch between Dark, Default, or Compact algorithms  
      algorithm: theme.defaultAlgorithm,  
      token: {  
        // Global Seed Token Overrides  
        colorPrimary: '\#1677ff',  
        borderRadius: 6,  
        fontFamily: 'Inter, \-apple-system, BlinkMacSystemFont, sans-serif',  
      },  
      components: {  
        // Component-Specific Token Overrides  
        Button: {  
          colorPrimary: '\#00b96b',  
          algorithm: true, // Enable algorithmic derivation for hover/active states  
        },  
        Table: {  
          headerBg: '\#f5f5f5',  
          rowHoverBg: '\#e6f7ff',  
        },  
      },  
    }}  
  \>  
    \<RouterProvider /\>  
  \</ConfigProvider\>  
);

.19

### **4.2 Migration from v5 to v6**

The transition to v6 introduces several breaking changes primarily aimed at cleaning up technical debt and enforcing strict React 18+ compatibility.  
**Critical Migration Steps:**

1. **React Version:** Projects must be upgraded to React 18 or newer. Support for React 16/17 has been dropped to leverage concurrent rendering features.20  
2. **Semantic DOM:** Many components have had their internal DOM structure refactored for better accessibility and semantic correctness. This means className targeting specific internal elements via global CSS may break. Developers should migrate to using the classNames and styles props which allow targeting specific sub-elements (e.g., header, body, footer of a Card) safely.18  
3. **Overlay Defaults:** Components like Modal and Drawer now have a blur effect on the mask enabled by default. This can be disabled globally via ConfigProvider if it causes performance issues on low-end devices.20  
4. **Removal of Legacy Props:** Deprecated props from v4/v5 that triggered warnings have been removed. The v5-patch-for-react-19 package is no longer required and should be uninstalled.20

### **4.3 New Enterprise Components**

Ant Design v6 standardizes several components that were previously experimental or required third-party libraries:

* **Tour:** A built-in component for creating step-by-step user onboarding guides. It supports complex positioning and semantic styling overrides.21  
* **Watermark:** A security component essential for enterprise applications to prevent data leaks by overlaying user identity information on sensitive screens.  
* **QRCode:** A native QR code generator, useful for mobile hand-off workflows.  
* **FloatButton:** A standardized floating action button for global utilities like "Back to Top" or triggering support widgets.

---

## **5\. ProComponents and CRUD Operations**

Ant Design Pro is defined by **ProComponents**, a library that operates at a higher level of abstraction than Ant Design. While Ant Design provides atoms (Buttons, Inputs), ProComponents provides molecules and organisms (Tables with search, Forms with layout).

### **5.1 ProTable: The CRUD Engine**

ProTable is the workhorse of any admin dashboard. It encapsulates the pattern of "Search Form \-\> Request \-\> Table \-\> Pagination \-\> Tool Bar" into a single component.

#### **5.1.1 The request Lifecycle**

The defining feature of ProTable is the request prop. Instead of managing loading states and useEffect hooks manually, developers provide an asynchronous function that returns data. ProTable manages the loading spinner, error handling, and re-fetching when pagination or filters change.22

TypeScript

\<ProTable\<UserItem\>  
  headerTitle="User Management"  
  actionRef={actionRef}  
  rowKey="id"  
  // The Request Lifecycle  
  request={async (params, sort, filter) \=\> {  
    // params: Includes current page, pageSize, and all form fields  
    // sort: Current sort state  
    // filter: Current filter state  
      
    const response \= await queryUsers({  
     ...params,  
      sort,  
      filter,  
    });

    return {  
      data: response.data,  
      success: true,  
      total: response.total,  
    };  
  }}  
  columns={columns}  
/\>

#### **5.1.2 The Power of valueType**

valueType is a property that unifies the render logic for both the table cell and the search form field.

* valueType: 'date': Renders a formatted date string in the table, and a DatePicker in the search form.  
* valueType: 'select': Renders the label corresponding to the value in the table (using valueEnum), and a Select dropdown in the search form.  
* valueType: 'money': Renders a currency formatted string.

This abstraction significantly reduces boilerplate code compared to manually defining render functions and form inputs separately.23

#### **5.1.3 Polling and Real-time Data**

For dashboards requiring real-time updates, ProTable supports a polling prop. Setting polling={2000} will automatically trigger the request function every 2 seconds. This is simpler than setting up setInterval and managing cleanup manually.24

### **5.2 ProForm: Intelligent Data Entry**

ProForm extends the basic Form component with layout awareness and built-in submission handling.

#### **5.2.1 Advanced Layouts**

ProForm creates specialized layouts for different contexts:

* ModalForm: A form wrapped in a Modal. It handles the open/close state and loading state of the submit button automatically.  
* DrawerForm: Similar to ModalForm but uses a Drawer sidebar.  
* StepsForm: Manages multi-step wizards, handling state preservation between steps.

#### **5.2.2 Handling Dependencies**

Complex enterprise forms often feature field dependencies (e.g., "Show the 'Region' select only if 'Country' is selected"). ProFormDependency creates a simplified render-prop API to handle this, avoiding the verbose Form.useWatch hook for simple cases.

TypeScript

\<ProFormDependency name={\['country'\]}\>  
  {({ country }) \=\> {  
    return country \=== 'USA'? (  
      \<ProFormSelect  
        name="state"  
        label="State"  
        options={getStates(country)}  
      /\>  
    ) : null;  
  }}  
\</ProFormDependency\>

.25  
---

## **6\. Data Flow and Network Layer**

UmiJS 4 creates a structured approach to data management, discouraging the "wild west" of ad-hoc fetch calls and scattered useState.

### **6.1 Unified Request Strategy**

Umi integrates @ahooksjs/useRequest as the standard for consuming asynchronous data. This hook provides a robust API for managing the lifecycle of a request.  
Enterprise Pattern:  
Requests are defined in src/services/ as pure async functions, then consumed in components via useRequest.

TypeScript

// src/services/user.ts  
export async function getUser(id: string) {  
  return request(\`/api/users/${id}\`);  
}

// src/pages/User/Profile.tsx  
import { useRequest } from '@umijs/max';  
import { getUser } from '@/services/user';

const UserProfile \= ({ userId }) \=\> {  
  const { data, error, loading, refresh } \= useRequest(  
    () \=\> getUser(userId),   
    {  
      refreshDeps: \[userId\], // Auto-refresh when ID changes  
      formatResult: (res) \=\> res.data, // Adapter for backend response structure  
    }  
  );

  if (loading) return \<Spin /\>;  
  if (error) return \<ErrorState /\>;  
  return \<UserDetails data={data} /\>;  
};

.27

#### **6.1.1 Global Interceptors and Error Handling**

The request configuration in app.tsx serves as the centralized gatekeeper for all network traffic.

* **Request Interceptors:** Used to inject the Authorization header (Bearer token) from local storage.  
* **Response Interceptors:** Used to parse custom backend error codes (e.g., converting a 200 OK with success: false into a frontend error).  
* **Global Error Handler:** A centralized function to catch specific HTTP codes (401, 403, 500\) and trigger UI feedback (Notification/Message) or redirection (to Login).28

### **6.2 Global State: useModel vs Redux**

Umi 4 promotes a "Simple Data Flow" model using plugin-model. This is a lightweight wrapper around React Context and Hooks.  
**Comparison:**

* **Redux/Toolkit:** Necessary for complex, synchronous client-side state (e.g., a collaborative whiteboard app, complex game state). It offers time-travel debugging and middleware.  
* **useModel:** Sufficient for 95% of CRUD applications. It handles global data like "CurrentUser," "Settings," and "Theme."

Implementation:  
Models are defined in src/models/ as custom hooks. The file name becomes the namespace.

TypeScript

// src/models/counter.ts  
import { useState } from 'react';  
export default () \=\> {  
  const \[count, setCount\] \= useState(0);  
  const increment \= () \=\> setCount(c \=\> c \+ 1);  
  return { count, increment };  
}

// Component  
const { count, increment } \= useModel('counter');

.29  
The @@initialState model is special; it is populated during the application startup phase (via getInitialState in app.tsx) and is guaranteed to be resolved before any page component renders.29  
---

## **7\. Enterprise Capability and Deployment**

### **7.1 Permission Management (RBAC)**

Enterprise applications require strict Role-Based Access Control (RBAC). Umi's plugin-access provides the mechanism to enforce this.

1. **Definition:** The src/access.ts file exports a function that takes the initialState (containing the user) and returns an object of boolean capabilities.  
   TypeScript  
   export default function access(initialState) {  
     const { currentUser } \= initialState |

| {};  
return {  
canAdmin: currentUser && currentUser.role \=== 'admin',  
canEdit: currentUser && (currentUser.role \=== 'admin' |  
| currentUser.role \=== 'editor'),  
};  
}  
2\. \*\*Enforcement:\*\* \* \*\*Route Level:\*\* Add \`access: 'canAdmin'\` to the route config. Umi will automatically block access and render a 403 page if false. \* \*\*Component Level:\*\* Use the \`\<Access\>\` component to conditionally render UI elements (e.g., hiding a "Delete" button).typescript

Delete Server

\`\`\`  
.30

### **7.2 Micro-frontends with Qiankun**

For massive enterprise systems, breaking a monolith into micro-frontends is often necessary. Umi Max has built-in support for **Qiankun**, a master-slave micro-frontend framework.

* **Master App:** Configures qiankun in config.ts to register sub-apps and routes.  
* **Slave App:** Enables the qiankun plugin in Umi, which automatically handles the lifecycle hooks (bootstrap, mount, unmount) required to run as a sub-app.  
* **Communication:** State can be shared between master and slave via useModel('@@qiankunStateFromMaster').31

### **7.3 Deployment Strategy**

Umi apps are typically deployed as static assets (SPA).

1. **Build:** npm run build generates the dist/ folder containing HTML, CSS, and JS.  
2. **Serving:** These assets are served via Nginx or a CDN.  
3. **Routing Support:** Since it is an SPA, the server must be configured to fallback to index.html for 404s to allow client-side routing to handle the URL.

**Docker Nginx Example:**

Dockerfile

FROM nginx:alpine  
COPY./dist /usr/share/nginx/html  
COPY nginx.conf /etc/nginx/conf.d/default.conf

The nginx.conf must include try\_files $uri $uri/ /index.html; to support Umi's routing.

## **Conclusion**

The technology stack of **UmiJS 4 (Max), Ant Design 6, and Ant Design Pro** represents the apex of "Configurable Enterprise Development" in 2025\. It trades the flexibility of unopinionated libraries for the velocity of a standardized, batteries-included framework.  
By leveraging **MFSU** for build performance, **ProComponents** for rapid CRUD development, and **CSS Variables** for modern theming, this stack solves the specific, recurring problems of B2B application development: maintainability, consistency, and scalability. While alternative stacks like Next.js or Refine offer compelling features for different niches, Umi remains the specialized, heavy-lifting tool of choice for complex, data-intensive internal systems.  
30

#### **Works cited**

1. UmiJS 2025: Leading Enterprise-Grade React Framework for Scalability \- Red Sky Digital, accessed November 25, 2025, [https://redskydigital.com/us/umijs-2025-leading-enterprise-grade-react-framework-for-scalability/](https://redskydigital.com/us/umijs-2025-leading-enterprise-grade-react-framework-for-scalability/)  
2. Upgrade to Umi 4 \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/introduce/upgrade-to-umi-4](https://umijs.org/en-US/docs/introduce/upgrade-to-umi-4)  
3. Configuration \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/api/config](https://umijs.org/en-US/docs/api/config)  
4. Plugin Development \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/guides/plugins](https://umijs.org/en-US/docs/guides/plugins)  
5. Routing \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/guides/routes](https://umijs.org/en-US/docs/guides/routes)  
6. MFSU \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/guides/mfsu](https://umijs.org/en-US/docs/guides/mfsu)  
7. Layout \- Ant Design, accessed November 25, 2025, [https://ant.design/components/layout/](https://ant.design/components/layout/)  
8. Layout and Menu \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/max/layout-menu](https://umijs.org/en-US/docs/max/layout-menu)  
9. How does UmiJS stack up against Next.js? \- LogRocket Blog, accessed November 25, 2025, [https://blog.logrocket.com/comparing-react-ssr-frameworks-umi-vs-next/](https://blog.logrocket.com/comparing-react-ssr-frameworks-umi-vs-next/)  
10. Difficult to understand : r/refine \- Reddit, accessed November 25, 2025, [https://www.reddit.com/r/refine/comments/1ep2vgr/difficult\_to\_understand/](https://www.reddit.com/r/refine/comments/1ep2vgr/difficult_to_understand/)  
11. Releases · umijs/umi \- GitHub, accessed November 25, 2025, [https://github.com/umijs/umi/releases](https://github.com/umijs/umi/releases)  
12. Configuration | UmiJS, accessed November 25, 2025, [https://umi-git-docs-ssr.umijs.vercel.app/config/](https://umi-git-docs-ssr.umijs.vercel.app/config/)  
13. Coding Standards \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/guides/lint](https://umijs.org/en-US/docs/guides/lint)  
14. FAQ \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/introduce/faq](https://umijs.org/en-US/docs/introduce/faq)  
15. 布局与菜单 \- UmiJS, accessed November 25, 2025, [https://umijs.org/docs/max/layout-menu](https://umijs.org/docs/max/layout-menu)  
16. Internationalization \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/max/i18n](https://umijs.org/en-US/docs/max/i18n)  
17. @umijs/plugin-locale, accessed November 25, 2025, [https://v3.umijs.org/plugins/plugin-locale](https://v3.umijs.org/plugins/plugin-locale)  
18. Changelog \- Ant Design, accessed November 25, 2025, [https://ant.design/changelog/](https://ant.design/changelog/)  
19. Customize Theme \- Ant Design, accessed November 25, 2025, [https://ant.design/docs/react/customize-theme/](https://ant.design/docs/react/customize-theme/)  
20. From v5 to v6 \- Ant Design, accessed November 25, 2025, [https://ant.design/docs/react/migration-v6/](https://ant.design/docs/react/migration-v6/)  
21. Tour \- Ant Design, accessed November 25, 2025, [https://ant.design/components/tour/](https://ant.design/components/tour/)  
22. @ant-design/pro-table CDN by jsDelivr \- A CDN for npm and GitHub, accessed November 25, 2025, [https://www.jsdelivr.com/package/npm/@ant-design/pro-table](https://www.jsdelivr.com/package/npm/@ant-design/pro-table)  
23. ProTable \- ProComponents \- Ant Design, accessed November 25, 2025, [https://procomponents.ant.design/en-US/components/table/](https://procomponents.ant.design/en-US/components/table/)  
24. useRequest \- ahooks, accessed November 25, 2025, [https://ahooks-v2.js.org/hooks/async/](https://ahooks-v2.js.org/hooks/async/)  
25. ProFormDependency \- ProComponents \- Ant Design, accessed November 25, 2025, [https://procomponents.ant.design/en-US/components/dependency/](https://procomponents.ant.design/en-US/components/dependency/)  
26. ProFormDependency \- ProComponents \- Ant Design, accessed November 25, 2025, [https://next-procomponents.ant.design/en-US/components/dependency/](https://next-procomponents.ant.design/en-US/components/dependency/)  
27. Request \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/max/request](https://umijs.org/en-US/docs/max/request)  
28. Runtime Configuration \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/api/runtime-config](https://umijs.org/en-US/docs/api/runtime-config)  
29. Data Stream \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/max/data-flow](https://umijs.org/en-US/docs/max/data-flow)  
30. Permissions \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/max/access](https://umijs.org/en-US/docs/max/access)  
31. Micro Frontends \- UmiJS, accessed November 25, 2025, [https://umijs.org/en-US/docs/max/micro-frontend](https://umijs.org/en-US/docs/max/micro-frontend)  
32. UmiJS \- Extensible enterprise-level front-end application framework., accessed November 25, 2025, [https://v3.umijs.org/](https://v3.umijs.org/)  
33. Turbopack vs. Webpack: Time to Ditch the Slug\! \- DEV Community, accessed November 25, 2025, [https://dev.to/mahdijazini/turbopack-vs-webpack-time-to-switch-it-up-4ep4](https://dev.to/mahdijazini/turbopack-vs-webpack-time-to-switch-it-up-4ep4)  
34. Why I chose T3 stack as the full-stack to build the react app \- DEV Community, accessed November 25, 2025, [https://dev.to/zenstack/why-i-choose-t3-stack-as-the-fullstack-to-build-the-react-app-1e1k](https://dev.to/zenstack/why-i-choose-t3-stack-as-the-fullstack-to-build-the-react-app-1e1k)  
35. Introduction \- Refine dev, accessed November 25, 2025, [https://refine.dev/docs/ui-integrations/ant-design/introduction/](https://refine.dev/docs/ui-integrations/ant-design/introduction/)  
36. Top 7 Alternatives to Next.js in 2025 | by Mike Chen | Bits and Pieces, accessed November 25, 2025, [https://blog.bitsrc.io/top-7-alternatives-to-next-js-in-2025-917bf9d5ffba](https://blog.bitsrc.io/top-7-alternatives-to-next-js-in-2025-917bf9d5ffba)  
37. Vite is known for its fast HMR, but the real performance boost comes from using SWC under the hood. \- Rakesh Kumar, accessed November 25, 2025, [https://rakeshkumar-42819.medium.com/vite-is-known-for-its-fast-hmr-but-the-real-performance-boost-comes-from-using-swc-under-the-hood-d975e2dec607](https://rakeshkumar-42819.medium.com/vite-is-known-for-its-fast-hmr-but-the-real-performance-boost-comes-from-using-swc-under-the-hood-d975e2dec607)  
38. When should you choose Next.js vs React \+ Vite for building web applications? \- Reddit, accessed November 25, 2025, [https://www.reddit.com/r/nextjs/comments/1neuh1s/when\_should\_you\_choose\_nextjs\_vs\_react\_vite\_for/](https://www.reddit.com/r/nextjs/comments/1neuh1s/when_should_you_choose_nextjs_vs_react_vite_for/)  
39. Zustand vs Redux Toolkit vs Context API in 2025: Which global state solution actually wins? : r/react \- Reddit, accessed November 25, 2025, [https://www.reddit.com/r/react/comments/1neu4wc/zustand\_vs\_redux\_toolkit\_vs\_context\_api\_in\_2025/](https://www.reddit.com/r/react/comments/1neu4wc/zustand_vs_redux_toolkit_vs_context_api_in_2025/)  
40. React-admin vs Refine \- Which React Framework is Best for B2B Apps?, accessed November 25, 2025, [https://refine.dev/blog/react-admin-vs-refine/](https://refine.dev/blog/react-admin-vs-refine/)
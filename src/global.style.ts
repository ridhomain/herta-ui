import { createGlobalStyle } from 'antd-style';

const GlobalStyle = createGlobalStyle`
  @import url('https://cdn.jsdelivr.net/gh/vercel/geist/dist/font/geist-sans.css');
  @import url('https://cdn.jsdelivr.net/gh/vercel/geist/dist/font/geist-mono.css');

  body {
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-family: 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
  }

  .ant-layout {
    min-height: 100vh;
  }

  .ant-pro-sider.ant-layout-sider.ant-pro-sider-fixed {
    left: unset;
  }

  canvas {
    display: block;
  }

  ul, ol {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  @media (max-width: 768px) {
    .ant-table {
      width: 100%;
      overflow-x: auto;
      
      &-thead > tr,
      &-tbody > tr {
        > th,
        > td {
          white-space: pre;
          > span {
            display: block;
          }
        }
      }
    }
  }

  .colorWeak {
    filter: invert(80%);
  }
`;

export default GlobalStyle;

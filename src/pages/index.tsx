import React from "react";
import clsx from "clsx";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import GitHubStarButton from '../components/GitHubStarButton';
import styles from "./styles.module.css";

type PathCardProps = {
  title: string;
  description: string;
  install: string;
  href: string;
  linkText: string;
};

const PathCard: React.FC<PathCardProps> = ({ title, description, install, href, linkText }) => (
  <div className={clsx("col col--4", styles.pathCard)}>
    <h3>{title}</h3>
    <p>{description}</p>
    <code className={styles.installCode}>{install}</code>
    <div className={styles.pathCardLink}>
      <Link to={href}>{linkText}</Link>
    </div>
  </div>
);

type FeatureSectionProps = {
  title: string;
  children: React.ReactNode;
  reversed?: boolean;
};

const FeatureSection: React.FC<FeatureSectionProps> = ({ title, children, reversed }) => (
  <section className={clsx(styles.featureSection, reversed && styles.featureSectionAlt)}>
    <div className="container">
      <h2 className={styles.featureSectionTitle}>{title}</h2>
      <div className={styles.featureSectionContent}>
        {children}
      </div>
    </div>
  </section>
);

const paths: PathCardProps[] = [
  {
    title: "Playwright Test",
    description: "功能完整的測試執行器，具備自動等待、斷言、追蹤與平行執行，支援 Chromium、Firefox 與 WebKit。",
    install: "npm init playwright@latest",
    href: "docs/intro",
    linkText: "測試文件",
  },
  {
    title: "Playwright CLI",
    description: "為 Claude Code、GitHub Copilot 等程式開發代理打造的省 token 瀏覽器自動化。以技能為基礎的工作流程，不帶來龐大的情境負擔。",
    install: "npm i -g @playwright/cli@latest",
    href: "docs/getting-started-cli",
    linkText: "CLI 文件",
  },
  {
    title: "Playwright MCP",
    description: "Model Context Protocol 伺服器，透過結構化的無障礙快照，讓 AI 代理完整控制瀏覽器。",
    install: "npx @playwright/mcp@latest",
    href: "docs/getting-started-mcp",
    linkText: "MCP 文件",
  },
];

const logos = [
  { imageUrl: "img/logos/VSCode.png", href: "https://code.visualstudio.com", alt: "VS Code" },
  { imageUrl: "img/logos/Bing.png", href: "https://bing.com", alt: "Bing" },
  { imageUrl: "img/logos/Outlook.png", href: "https://outlook.com", alt: "Outlook" },
  { imageUrl: "img/logos/DHotstar.jpg", href: "https://www.hotstar.com/", alt: "Disney+ Hotstar" },
  { imageUrl: "img/logos/MUI.png", href: "https://github.com/mui-org/material-ui", alt: "Material UI" },
  { imageUrl: "img/logos/ING.png", href: "https://github.com/ing-bank/lion", alt: "ING" },
  { imageUrl: "img/logos/Adobe2.png", href: "https://github.com/adobe/spectrum-web-components", alt: "Adobe" },
  { imageUrl: "img/logos/ReactNavigation.png", href: "https://github.com/react-navigation/react-navigation", alt: "React Navigation" },
  { imageUrl: "img/logos/accessibilityinsights.png", href: "https://accessibilityinsights.io/", alt: "Accessibility Insights" },
];

const Home: React.FC = () => {
  const context = useDocusaurusContext();
  const { siteConfig } = context;
  return (
    <Layout
      title={siteConfig.tagline}
      description="為應用程式、腳本與 AI 代理打造的 Web 自動化與測試"
    >
      {/* Hero */}
      <header className={clsx("hero hero--primary", styles.heroBanner)}>
        <div className="container">
          <h1 className={clsx("hero__title", styles.heroTitle)}>
            <span className={styles.highlight}>Playwright</span> 為測試、腳本與
            AI&nbsp;代理提供可靠的 Web 自動化。
          </h1>
          <p className={styles.heroSubtitle}>
            同一個 API 驅動 Chromium、Firefox 與 WebKit——用於您的測試、腳本與代理工作流程。
            支援{' '}
            <a href="https://playwright.dev/docs/intro">TypeScript</a>,{' '}
            <a href="https://playwright.dev/python/docs/intro">Python</a>,{' '}
            <a href="https://playwright.dev/dotnet/docs/intro">.NET</a>, and{' '}
            <a href="https://playwright.dev/java/docs/intro">Java</a>。
          </p>
          <div className={styles.buttons}>
            <Link className={styles.getStarted} to="docs/intro">
              開始使用
            </Link>
            <GitHubStarButton owner="microsoft" repo={siteConfig.customFields.repositoryName as string} />
          </div>
        </div>
      </header>

      <main>
        {/* Path cards */}
        <section className={styles.pathCards}>
          <div className="container">
            <div className="row">
              {paths.map((props, idx) => (
                <PathCard key={idx} {...props} />
              ))}
            </div>
          </div>
        </section>

        {/* Testing features */}
        <FeatureSection title="為測試而生" reversed>
          <div className="row">
            <div className="col col--6">
              <h4>自動等待與網頁優先斷言</h4>
              <p>
                Playwright 會在執行動作前，先等待元素變得可操作。
                斷言會自動重試，直到滿足條件為止。沒有人為設定的逾時，
                也沒有不穩定測試。
              </p>
              <h4>測試隔離</h4>
              <p>
                每個測試都會取得全新的瀏覽器情境——相當於全新的瀏覽器設定檔。
                以幾乎零額外負擔達成完整隔離。只需保存一次身份驗證狀態，即可在
                所有測試中重用。
              </p>
            </div>
            <div className="col col--6">
              <h4>韌性定位器</h4>
              <p>
                用反映使用者如何看待頁面的選擇器尋找元素：{' '}
                <code>getByRole</code>, <code>getByLabel</code>, <code>getByPlaceholder</code>,{' '}
                <code>getByTestId</code>。不再有脆弱的 CSS 路徑。
              </p>
              <h4>平行執行與分片</h4>
              <p>
                測試預設會在所有已組態的瀏覽器上平行執行。
                分片到多台機器，讓 CI 更快。每次 commit 都有完整的
                跨瀏覽器覆蓋。
              </p>
            </div>
          </div>
        </FeatureSection>

        {/* Agent features */}
        <FeatureSection title="為 AI 代理而生">
          <div className="row">
            <div className="col col--6">
              <h4>無障礙快照，而非螢幕截圖</h4>
              <p>
                代理透過結構化的無障礙樹與頁面互動——元素角色、
                名稱與 ref。結果確定且毫不含糊，不需要視覺模型。
              </p>
              <h4>MCP 伺服器</h4>
              <p>
                即插即用的 <a href="https://modelcontextprotocol.io" target="_blank" rel="noreferrer noopener">Model Context Protocol</a> 伺服器，
                適用於 VS Code、Cursor、Claude Desktop、Windsurf 與任何 MCP 用戶端。透過標準工具呼叫
                完整控制瀏覽器。
              </p>
            </div>
            <div className="col col--6">
              <h4>程式開發代理專用 CLI</h4>
              <p>
                省 token 的命令列介面，附可安裝的技能。專為
                Claude Code、GitHub Copilot 等程式開發代理打造，平衡
                瀏覽器自動化與大型程式碼庫的需求。
              </p>
              <h4>工作階段監控</h4>
              <p>
                視覺化儀表板，即時預覽所有執行中瀏覽器工作階段的畫面。
                點按任一工作階段即可放大並接管控制。
              </p>
            </div>
          </div>
        </FeatureSection>

        {/* Tooling */}
        <FeatureSection title="強大的工具" reversed>
          <div className="row">
            <div className="col col--4">
              <h4><a href="docs/codegen">測試產生器</a></h4>
              <p>
                在瀏覽器中錄製您的操作，Playwright 會寫出測試程式碼。
                從錄製工具列產生斷言。點按元素即可挑選
                定位器。
              </p>
            </div>
            <div className="col col--4">
              <h4><a href="docs/trace-viewer-intro">追蹤檢視器</a></h4>
              <p>
                完整的測試執行時間軸，包含每一步的 DOM 快照、網路請求、
                主控台記錄與螢幕截圖。不必重新執行即可
                調查失敗原因。
              </p>
            </div>
            <div className="col col--4">
              <h4><a href="docs/getting-started-vscode">VS Code 擴充功能</a></h4>
              <p>
                直接在編輯器中執行、除錯與產生測試。
                設定中斷點、在瀏覽器中即時檢查定位器，並在
                側邊欄檢視完整執行追蹤。
              </p>
            </div>
          </div>
        </FeatureSection>

        {/* Cross-browser */}
        <section className={styles.crossBrowser}>
          <div className="container" style={{ textAlign: 'center' }}>
            <img src="img/logos/Browsers.png" width="30%" alt="Chromium, Firefox, WebKit" />
            <p className={styles.crossBrowserText}>
              <b>任何瀏覽器。任何平台。</b>在 Linux、macOS 與 Windows 上使用 Chromium、Firefox 與 WebKit。
              支援無頭與有頭模式。另支援{' '}
              <a href="https://playwright.dev/python/docs/intro">Python</a>,{' '}
              <a href="https://playwright.dev/dotnet/docs/intro">.NET</a>, and{' '}
              <a href="https://playwright.dev/java/docs/intro">Java</a>。
            </p>
          </div>
        </section>

        {/* Logos */}
        <section className={styles.logosSection}>
          <div className="container">
            <div className="row">
              <div className={clsx("col col--12", styles.logosColumn)}>
                <h2>深受企業與開放原始碼專案信賴</h2>
                <ul className={styles.logosList}>
                  {logos.map(({ imageUrl, href, alt }, idx) => (
                    <li key={idx}>
                      <a href={href} target="_blank" rel="noreferrer noopener">
                        <img src={imageUrl} alt={alt} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

export default Home;

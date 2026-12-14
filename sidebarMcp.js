module.exports = {
  mcp: [
    'introduction',
    {
      type: 'category',
      label: '開始使用',
      items: [
        'installation',
        {
          type: 'category',
          label: '用戶端設定',
          items: [
            'clients/vscode',
            'clients/cursor',
            'clients/claude-code',
            'clients/claude-desktop',
            'clients/windsurf',
            'clients/other-clients',
          ],
          collapsed: true,
        },
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: '核心概念',
      items: [
        'snapshots',
        'capabilities',
        'vision-mode',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: '瀏覽器自動化',
      items: [
        'tools/navigation',
        'tools/interaction',
        'tools/forms',
        'tools/keyboard-mouse',
        'tools/tabs',
        'tools/dialogs',
        'tools/file-upload',
        'tools/waiting',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: '網路與儲存空間',
      items: [
        'tools/network-mocking',
        'tools/storage',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: '開發者工具',
      items: [
        'tools/console',
        'tools/screenshots',
        'tools/code-execution',
        'tools/tracing',
        'tools/devtools',
        'tools/assertions',
        'tools/pdf',
      ],
      collapsed: false,
    },
    'tools/video',
    {
      type: 'category',
      label: '工作階段',
      items: [
        'configuration/user-profile',
        'configuration/browser-extension',
      ],
      collapsed: false,
    },
    'configuration/options',
  ],
};

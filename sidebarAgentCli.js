module.exports = {
  agentCli: [
    'introduction',
    {
      type: 'category',
      label: '開始使用',
      items: [
        'installation',
        'quick-start',
        'skills',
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
        'commands/navigation',
        'commands/interaction',
        'commands/keyboard-mouse',
        'commands/tabs',
        'commands/dialogs',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: '網路與儲存空間',
      items: [
        'commands/network-routing',
        'commands/storage',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: '開發者工具',
      items: [
        'commands/console-eval',
        'commands/screenshots-pdf',
        'commands/codegen',
        'commands/tracing',
        'commands/test-debugging',
      ],
      collapsed: false,
    },
    'commands/video-recording',
    {
      type: 'category',
      label: '工作階段',
      items: [
        'sessions',
        'commands/attach',
      ],
      collapsed: false,
    },
    'configuration',
  ],
};

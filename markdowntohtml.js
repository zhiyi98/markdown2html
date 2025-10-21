(() => {
  let markedUrl = 'https://cdn.jsdelivr.net/npm/marked/marked.min.js';
  let cssUrl = './index.css';

  // 确保 marked 已配置
  let ensureMarkedConfigured = () => {
    if (typeof marked !== 'undefined') {
      marked.setOptions({
        gfm: true,
        breaks: false,
      });
    }
  }

  // 动态加载 marked（若未加载）
  let loadMarked = () => {
    if (typeof window.marked !== 'undefined') {
      // 已存在，确保配置后转换
      marked.setOptions({ gfm: true, breaks: false });
      convertMarkdown();
      return;
    }
    let script = document.createElement('script');
    script.src = markedUrl;
    script.async = true;
    script.onload = function () {
      if (typeof window.marked !== 'undefined') {
        marked.setOptions({ gfm: true, breaks: false });
        convertMarkdown();
      }
    };
    script.onerror = function () {
      console.error('加载 marked 失败');
    };
    document.head.appendChild(script);
  }

  // 注入样式表
  let injectStyles = () => {
    // 动态加载 index.css
    let link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = cssUrl;
    document.head.appendChild(link);
  }

  // 转换 Markdown 为 HTML
  let convertMarkdown = () => {
    let editor = document.getElementById('editor');
    let preview = document.getElementById('preview');
    if (!editor || !preview || typeof marked === 'undefined') return;

    let markdownText = editor.value || '';
    let html = marked.parse(markdownText);
    preview.innerHTML = html;
  }

  // 切换主题
  let switchTheme = (theme) => {
    document.body.className = theme + '-theme';
  }

  // 初始化
  let init = () => {
    injectStyles();
    loadMarked();
    ensureMarkedConfigured();
  }

  // 监听 DOM 加载完成事件
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // 暴露转换函数和主题切换函数
  window.convertMarkdown = convertMarkdown;
  window.switchTheme = switchTheme;
})();
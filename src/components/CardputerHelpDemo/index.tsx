import React, {useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const digits = '1234567890';
const topics = {
  zh: ['Grok 翻页', 'Grok 会话', '语音输入', '终端阅读', '网络连接', '安装工具', '桌面切换', '窗口管理', '键盘导航', '亮度与声音'],
  en: ['Grok scrolling', 'Grok sessions', 'Voice input', 'Terminal', 'Network', 'Install tools', 'Desktops', 'Windows', 'Keyboard', 'Light & sound'],
};

export default function CardputerHelpDemo({zh = false}: {zh?: boolean}) {
  const base = useBaseUrl('/img/guides/cardputer-zero/');
  const [lang, setLang] = useState<'zh' | 'en'>(zh ? 'zh' : 'en');
  const [page, setPage] = useState('index');
  const closed = page === 'desktop';
  const index = digits.indexOf(page);
  const title = closed ? (lang === 'zh' ? '桌面' : 'Desktop') :
    index < 0 ? (lang === 'zh' ? '使用帮助' : 'Help index') : topics[lang][index];
  const picture = closed ? 'desktop' : lang + '-' + page;

  function press(key: string) {
    if (key === 'h') setPage(closed ? 'index' : 'desktop');
    else if (closed) return;
    else if (key === 'l') setLang(lang === 'zh' ? 'en' : 'zh');
    else if (key === 'i') setPage('index');
    else if (key === 'escape' || key === 'q') setPage('desktop');
    else if (key === 'a') setPage(digits[index < 0 ? 9 : (index + 9) % 10]);
    else if (key === 'd') setPage(digits[(index + 1) % 10]);
    else if (/^[0-9]$/.test(key)) setPage(key);
  }
  function onKey(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.ctrlKey || event.altKey || event.metaKey || event.nativeEvent.isComposing) return;
    const key = event.key.toLowerCase();
    if (!/^(?:[0-9adliqh]|escape)$/.test(key) || (closed && key !== 'h')) return;
    event.preventDefault();
    if (!event.repeat) press(key);
  }

  const controls = [
    ['a', 'A', zh ? '上一页' : 'Prev'],
    ['d', 'D', zh ? '下一页' : 'Next'],
    ['l', 'L', lang === 'zh' ? 'English' : '中文'],
    ['i', 'Tab', zh ? '目录' : 'Index'],
    ['escape', 'Esc', zh ? '关闭' : 'Close'],
    ['h', 'Fn+H', zh ? '帮助' : 'Help'],
  ];
  return (
    <div className={styles.demo} role="group" tabIndex={0} onKeyDown={onKey}
      aria-label={zh ? '卡片机帮助演示' : 'Pocket help demo'}>
      <div className={styles.panel}>
        <div className={styles.bar}>
          <span>POCKET</span><span>320 × 170</span>
        </div>
        <img width="320" height="170" className="no-zoom" src={base + picture + '.png'} alt={title}/>
        <div className={styles.status} aria-live="polite" lang={lang === 'zh' ? 'zh-Hans' : 'en'}>
          {index >= 0 && page + ' / '}{title}
        </div>
      </div>
      <div className={styles.pad}>
        <div className={styles.numbers}>
          {digits.split('').map((key, i) => (
            <button type="button" key={key} aria-pressed={key === page}
              aria-label={key + ' ' + topics[zh ? 'zh' : 'en'][i]}
              aria-disabled={closed} onClick={() => press(key)}>{key}</button>
          ))}
        </div>
        <div className={styles.keys}>
          {controls.map(([key, label, hint]) => (
            <button type="button" key={key} onClick={() => press(key)} aria-disabled={closed && key !== 'h'}>
              {label}<small>{hint}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

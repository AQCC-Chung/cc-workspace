import { Link } from 'react-router-dom'
import './Home.css'

const FEATURES = [
    {
        icon: '💪',
        title: 'FitTracker',
        desc: '記錄每天的訓練組數、重量與進步軌跡。',
        to: '/gym',
        accent: 'var(--accent-green)',
        ready: true,
    },
    {
        icon: '📈',
        title: '台股波段監控',
        desc: '整合 Z-Score、TD九轉、AVWAP 與投信籌碼，自動產生短線波段訊號。',
        to: '/stock',
        accent: 'var(--accent-green)',
        ready: true,
    },
]

export default function Home() {
    return (
        <div className="home">
            <header className="home-header">
                <h1>CC Workspace</h1>
                <p>你的個人多功能工具站</p>
            </header>

            <div className="feature-grid">
                {FEATURES.map(({ icon, title, desc, to, accent, ready }) => (
                    <Link
                        key={to}
                        to={to}
                        className="feature-card"
                        style={{ '--card-accent': accent }}
                    >
                        <span className="feature-icon">{icon}</span>
                        <h3>{title}</h3>
                        <p>{desc}</p>
                        <span className={`feature-badge ${ready ? 'ready' : 'coming'}`}>
                            {ready ? '✓ 已上線' : '⏳ 開發中'}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    )
}

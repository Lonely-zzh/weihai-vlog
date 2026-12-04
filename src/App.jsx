import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const chapters = [
  {
    no: '01',
    place: '环海路',
    title: '把海岸线开成一条逆时针的线',
    date: '2026.07.10',
    meta: 'DAY 1 · 自驾 · 停车费 20 元',
    lead:
      '八点取车，八点半从合庆码头出发。海源公园、半月湾、猫头山、葡萄滩、金海滩、国际海水浴场、火炬八街、小石岛——一天绕完半个半岛，门票一分没花。',
    photos: [
      {
        src: 'photos/car-window.webp',
        frame: 'FRAME 01',
        stamp: "'26 07 10 09:12",
        cap: '车里看出去的海，玻璃上还有昨天的雨',
        size: 'half',
      },
      {
        src: 'photos/cargo-1.webp',
        frame: 'FRAME 02',
        stamp: "'26 07 10 10:40",
        cap: '港口的货轮，海鸥比船先到',
        size: 'half',
      },
      {
        src: 'photos/gulls-rocks.webp',
        frame: 'FRAME 03',
        stamp: "'26 07 10 15:26",
        cap: '礁石上排队站好的海鸥',
        size: 'half',
      },
      {
        src: 'photos/seaside-park.webp',
        frame: 'FRAME 04',
        stamp: "'26 07 10 16:58",
        cap: '海边游乐场，摩天轮没有开',
        size: 'half',
      },
    ],
  },
  {
    no: '02',
    place: '荣成',
    title: '一直往东，直到没有路',
    date: '2026.07.11',
    meta: 'DAY 2 · 自驾 · 门票 756 元',
    lead:
      '成山头是中国大陆最东端，再往东就是海。摩天岭的索道跨在海面上，风把车厢吹得晃；下午去神雕山和那香海，傍晚在布鲁威斯沉船等日落。',
    photos: [
      {
        src: 'photos/cable-car.webp',
        frame: 'FRAME 05',
        stamp: "'26 07 11 11:52",
        cap: '跨海索道，黄绿色的车厢',
        size: 'wide',
      },
      {
        src: 'photos/temple-eave.webp',
        frame: 'FRAME 06',
        stamp: "'26 07 11 09:34",
        cap: '景区里的飞檐，脊兽排了一整排',
        size: 'tall',
      },
      {
        src: 'photos/temple.webp',
        frame: 'FRAME 07',
        stamp: "'26 07 11 09:41",
        cap: '好运宫，红墙被晒得发亮',
        size: 'half',
      },
      {
        src: 'photos/dongcun-stone.webp',
        frame: 'FRAME 08',
        stamp: "'26 07 11 14:07",
        cap: '东村，石头上的红字比路牌好认',
        size: 'half',
      },
    ],
  },
  {
    no: '03',
    place: '刘公岛',
    title: '岛上的时间比岸上慢',
    date: '2026.07.12',
    meta: 'DAY 3 · 船票 76 元/人',
    lead:
      '八点半的船，十二点半回。甲午战争博物馆里，蜡像和场景复原把一百多年前的硝烟直接摆在你面前，展厅很暗，没人说话。',
    photos: [
      {
        src: 'photos/wax-figure.webp',
        frame: 'FRAME 09',
        stamp: "'26 07 12 10:18",
        cap: '蜡像的胡子和官帽，比真人还真',
        size: 'tall',
      },
      {
        src: 'photos/diorama.webp',
        frame: 'FRAME 10',
        stamp: "'26 07 12 10:26",
        cap: '场景复原：抱着孩子跑的一家人',
        size: 'wide',
      },
      {
        src: 'photos/reef-waves.webp',
        frame: 'FRAME 11',
        stamp: "'26 07 12 11:47",
        cap: '岛北边的礁石，浪一直没停过',
        size: 'half',
      },
    ],
    note: {
      k: 'NOTE',
      span: 6,
      text: '展厅里不能开闪光灯，很多张都拍糊了。回来翻看，糊掉的那些反而更像记忆本来的样子。',
    },
  },
  {
    no: '04',
    place: '日出',
    title: '把鸡鸣岛换成一场日出',
    date: '2026.07.12 — 07.13',
    meta: 'DAY 3–4 · 免费',
    lead:
      '原计划下午去鸡鸣岛，临时改成在沙滩等第二天的日出。四点半起床，五点到海边，天从灰蓝变成橘色，只用了二十分钟。',
    photos: [
      {
        src: 'photos/beach-sunrise.webp',
        frame: 'FRAME 12',
        stamp: "'26 07 13 05:07",
        cap: '沙滩上的躺椅还没人，太阳先到了',
        size: 'full',
      },
      {
        src: 'photos/sea-sunset.webp',
        frame: 'FRAME 13',
        stamp: "'26 07 12 19:21",
        cap: '前一天傍晚的海，橘色铺了一整条',
        size: 'half',
      },
    ],
    note: {
      k: 'ALARM 04:30',
      span: 6,
      text: '闹钟定在四点半，出门时天还是黑的。走到海边刚好赶上天边泛白，二十分钟后，整片海都亮了。',
    },
  },
  {
    no: '05',
    place: '同行的人',
    title: '四个人，一辆车，五天',
    date: '2026.07.09 — 07.13',
    meta: '4 人 · 5 天 4 夜 · 希尔曼酒店',
    lead:
      '五天里拍得最多的其实是彼此。原图都留在硬盘里，网上这一版只留下轮廓——看得出一群人很开心，看不出谁是谁。',
    photos: [
      {
        src: 'photos/group-selfie.webp',
        frame: 'FRAME 15',
        stamp: "'26 07 11 19:33",
        cap: '四个人的合影，背景是刚亮起来的路灯',
        size: 'half',
      },
      {
        src: 'photos/selfie-pier.webp',
        frame: 'FRAME 16',
        stamp: "'26 07 11 18:46",
        cap: '在码头举着手机找信号',
        size: 'half',
      },
      {
        src: 'photos/sea-profile.webp',
        frame: 'FRAME 17',
        stamp: "'26 07 12 19:12",
        cap: '有人一直看着海，没说话',
        size: 'tall',
      },
    ],
    note: {
      k: 'PRIVACY',
      span: 8,
      text: '所有出现人像的照片，整张做了轻度高斯模糊——认得出是一群人，认不出是谁。这样发出来，大家都自在。',
    },
  },
]

const index = [
  { no: '01', place: '环海路', note: '逆时针一圈，停车 20 元', date: '07.10' },
  { no: '02', place: '荣成', note: '成山头到布鲁威斯，门票 756 元', date: '07.11' },
  { no: '03', place: '刘公岛', note: '76 元船票，一座岛的上午', date: '07.12' },
  { no: '04', place: '日出', note: '四点半起床，免费', date: '07.13' },
]

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    // 截图/打印等“静止”场景：?still=1 直接显示全部，避免滚动时机影响
    if (new URLSearchParams(window.location.search).has('still')) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function TopBar({ progress }) {
  return (
    <header className="topbar">
      <div className="tb-left">
        <span className="rec" aria-hidden="true" />
        REC · TRAVEL JOURNAL
      </div>
      <div className="tb-mid">CH.07 / WEIHAI 2026</div>
      <div className="tb-right">35 MM · EXP. 2026</div>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
    </header>
  )
}

function Hero() {
  return (
    <section className="hero">
      <img className="hero-img" src="photos/sunset-silhouette.webp" alt="威海海边日落，一个举起手的人影" />
      <div className="hero-shade" />
      <div className="hero-side">
        LAT 37.5° N<br />
        LON 122.1° E<br />
        ALT 0 M
      </div>
      <div className="hero-inner">
        <div className="hero-eyebrow">A ROAD MOVIE IN STILL FRAMES</div>
        <h1>
          <span>一路向东</span>
          <span className="thin">到海为止</span>
        </h1>
        <p className="hero-lead">
          七月的威海，四个人、一辆新能源车、五天四夜。
          <br />
          把环海路绕成一条逆时针的线，把日出和日落都留在同一卷底片里。
        </p>
        <div className="hero-meta">
          <span>2026.07.09 — 07.13</span>
          <span>威海 / 荣成</span>
          <span>4 人 · 5 天 4 夜</span>
        </div>
      </div>
      <div className="scroll-cue">
        <span>向下滚</span>
        <span className="line" />
        <span>SCROLL</span>
      </div>
    </section>
  )
}

function Shot({ photo, onOpen }) {
  return (
    <figure
      className={`shot ${photo.size}`}
      data-reveal
      onClick={() => onOpen(photo)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onOpen(photo)
      }}
    >
      <div className="shot-frame">
        <img src={photo.src} alt={photo.cap} loading="lazy" decoding="async" />
        <span className="frame-no">{photo.frame}</span>
        <span className="frame-stamp">{photo.stamp}</span>
        <span className="corner tl" />
        <span className="corner tr" />
        <span className="corner bl" />
        <span className="corner br" />
      </div>
      <figcaption>{photo.cap}</figcaption>
    </figure>
  )
}

function Chapter({ chapter, onOpen }) {
  return (
    <section className="chapter" id={`ch-${chapter.no}`}>
      <div className="chapter-head">
        <div className="chapter-kicker" data-reveal>
          CHAPTER {chapter.no}
        </div>
        <div className="chapter-date" data-reveal>
          {chapter.date}
        </div>
      </div>
      <h2 data-reveal>
        {chapter.place}
        <span className="dot">·</span>
        <em>{chapter.title}</em>
      </h2>
      <p className="chapter-lead" data-reveal>
        {chapter.lead}
      </p>
      <div className="chapter-meta" data-reveal>
        {chapter.meta}
      </div>
      <div className="shots">
        {chapter.photos.map((p) => (
          <Shot key={p.src} photo={p} onOpen={onOpen} />
        ))}
        {chapter.note && (
          <div
            className="shot note"
            style={{ gridColumn: `span ${chapter.note.span}` }}
            data-reveal
          >
            <div className="note-card">
              <span className="nk">{chapter.note.k}</span>
              <p>{chapter.note.text}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function Lightbox({ open, onClose, onStep }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose, onStep])

  if (!open) return null
  return (
    <div className="lightbox" onClick={onClose}>
      <img src={open.src} alt={open.cap} onClick={(e) => e.stopPropagation()} />
      <div className="lb-cap">
        <span>{open.frame} · {open.stamp}</span>
        <span>{open.cap}</span>
      </div>
      <button className="lb-close" onClick={onClose} aria-label="关闭">
        ✕
      </button>
      <button
        className="lb-prev"
        onClick={(e) => {
          e.stopPropagation()
          onStep(-1)
        }}
        aria-label="上一张"
      >
        ←
      </button>
      <button
        className="lb-next"
        onClick={(e) => {
          e.stopPropagation()
          onStep(1)
        }}
        aria-label="下一张"
      >
        →
      </button>
    </div>
  )
}

function Player({ audioRef }) {
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onError = () => setFailed(true)
    a.addEventListener('play', onPlay)
    a.addEventListener('pause', onPause)
    a.addEventListener('error', onError)
    return () => {
      a.removeEventListener('play', onPlay)
      a.removeEventListener('pause', onPause)
      a.removeEventListener('error', onError)
    }
  }, [audioRef])

  const toggle = async () => {
    const a = audioRef.current
    if (!a) return
    try {
      if (a.paused) await a.play()
      else a.pause()
    } catch {
      setFailed(true)
    }
  }

  return (
    <div className={`player ${playing ? 'spin' : ''}`}>
      <button className="disc" onClick={toggle} aria-label={playing ? '暂停背景音乐' : '播放背景音乐'}>
        <span className="disc-hole" />
      </button>
      <div className="player-text">
        <strong>想去海边</strong>
        <span>夏日入侵企画 · 2020</span>
        <button className="player-btn" onClick={toggle} disabled={failed}>
          {failed ? '音频待放入 public/audio/' : playing ? 'Ⅱ 暂停' : '▶ 播放'}
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [progress, setProgress] = useState(0)
  const [lightbox, setLightbox] = useState(null)
  const audioRef = useRef(null)
  const allPhotos = useMemo(() => chapters.flatMap((c) => c.photos), [])
  useReveal()

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const unlock = () => {
      if (a.paused && !a.dataset.blocked) {
        a.play().catch(() => {})
      }
      window.removeEventListener('pointerdown', unlock)
    }
    window.addEventListener('pointerdown', unlock)
    return () => window.removeEventListener('pointerdown', unlock)
  }, [])

  const openPhoto = useCallback((photo) => setLightbox(photo), [])
  const step = useCallback(
    (dir) => {
      setLightbox((cur) => {
        if (!cur) return cur
        const i = allPhotos.findIndex((p) => p.src === cur.src)
        const next = allPhotos[(i + dir + allPhotos.length) % allPhotos.length]
        return next
      })
    },
    [allPhotos],
  )

  return (
    <>
      <TopBar progress={progress} />
      <div className="grain" aria-hidden="true" />

      <Hero />

      <div className="intro">
        <p className="intro-kicker" data-reveal>
          THE FILM LOG
        </p>
        <p className="intro-big" data-reveal>
          有些照片不是为了好看，
          <br />
          是为了证明那天我真的在场。
        </p>
        <p className="intro-sub" data-reveal>
          2026 年 7 月 9 日晚上九点，火车到威海站，步行去酒店。
          接下来的四天，我们把车开上环海路，一直往东，直到海挡住路。
        </p>
      </div>

      {chapters.map((c) => (
        <Chapter key={c.no} chapter={c} onOpen={openPhoto} />
      ))}

      <section className="quote">
        <span className="quote-mark">“</span>
        <blockquote data-reveal>
          回程的火车上翻相册，才发现记住的从来不是景点，
          <br />
          是猫头山那阵把人吹退两步的风。
        </blockquote>
        <cite data-reveal>— 记于返程的火车上</cite>
      </section>

      <section className="index">
        <div className="index-head">
          <span data-reveal>INDEX</span>
          <span data-reveal>地点</span>
          <span data-reveal>四天，四段路</span>
          <span data-reveal>日期</span>
        </div>
        {index.map((it) => (
          <a className="index-row" href={`#ch-${it.no}`} key={it.no} data-reveal>
            <span className="idx-no">{it.no}</span>
            <span className="idx-place">{it.place}</span>
            <span className="idx-note">{it.note}</span>
            <span className="idx-date">{it.date}</span>
          </a>
        ))}
      </section>

      <footer className="footer">
        <div>
          <span className="mono">NEXT STOP: UNKNOWN</span>
          <span className="mono">SHOT ON A PHONE · EDITED IN A BROWSER</span>
        </div>
        <div className="footer-big">一路向东，到海为止。</div>
      </footer>

      <Lightbox
        open={lightbox}
        onClose={() => setLightbox(null)}
        onStep={step}
      />
      <Player audioRef={audioRef} />
      <audio ref={audioRef} src="audio/want-to-sea.mp3" loop preload="none" />
    </>
  )
}


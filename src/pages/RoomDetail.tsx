import { useEffect, useId, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Copy, Maximize2, Share2, Sparkles, X } from 'lucide-react';
import { useLang } from '@/context/LangContext';
import { rooms, t, tr } from '@/data/content';

function parseYouTubeVideo(url: string) {
  const shortsMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{6,})/);
  if (shortsMatch) {
    return { id: shortsMatch[1], isPortraitSource: true };
  }

  const standardMatch = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{6,})/
  );

  return {
    id: standardMatch?.[1] ?? 'ofFABRUSVsY',
    isPortraitSource: !standardMatch,
  };
}

function buildStoryEmbedUrl(videoId: string) {
  const params = new URLSearchParams({
    autoplay: '1',
    mute: '1',
    loop: '1',
    playlist: videoId,
    controls: '0',
    disablekb: '1',
    fs: '0',
    modestbranding: '1',
    rel: '0',
    playsinline: '1',
    iv_load_policy: '3',
  });
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.3H7.4v3.2h2.8V22h3.3z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M21.4 4.6 2.9 11.7c-1.3.5-1.3 1.2-.2 1.6l4.7 1.5 11-6.9c.5-.3 1-.1.6.2l-8.9 8-.3 4.9c.5 0 .7-.2 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.8-.8l3.2-15.1c.3-1.3-.5-1.9-1.7-1.3z" />
    </svg>
  );
}

function ImoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.5c4.9 0 8.8 3.6 8.8 8s-3.9 8-8.8 8c-1.4 0-2.8-.3-4-.9L4 20l1.2-3.3A7.5 7.5 0 0 1 3.2 11.5c0-4.4 3.9-8 8.8-8Z" />
      <circle cx="8.5" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.6 10.3v2.9M14.3 10.3v2.9M11.6 11.2c.6-.9 1.9-.9 2.7 0M14.3 11.2c.6-.9 1.9-.9 2.7 0v2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function RoomDetail({ onBook }: { onBook: () => void }) {
  const { id } = useParams<{ id: string }>();
  const { lang } = useLang();
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shareTitleId = useId();

  const roomIndex = rooms.findIndex((r) => r.id === id);
  const room = roomIndex >= 0 ? rooms[roomIndex] : null;

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : `https://lemahotel.com/rooms/${id ?? ''}`;
  const roomImageUrl =
    typeof window !== 'undefined' && room
      ? new URL(room.image, window.location.origin).href
      : room?.image ?? '';

  useEffect(() => {
    if (!room) return;
    const title = `${tr(room.name, lang)} · Lema Hotel`;
    const description = tr(room.desc, lang);
    const imageUrl = new URL(room.image, window.location.origin).href;

    document.title = title;

    const setMeta = (attr: 'property' | 'name', key: string, content: string) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:url', window.location.href);
    setMeta('name', 'twitter:image', imageUrl);
  }, [room, lang]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (shareOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      setCopied(false);
      setShareNote(null);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [shareOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  if (!room) {
    return (
      <main>
        <section className="room-hero" style={{ backgroundImage: 'url(/assets/Images/room1.webp)' }}>
          <div className="room-hero-overlay" />
          <div className="room-hero-content">
            <p className="eyebrow light">{tr(t.sections.stayEyebrow, lang)}</p>
            <h1>{tr(t.rooms.notFound, lang)}</h1>
            <p className="room-hero-meta">{tr(t.rooms.subtitle, lang)}</p>
          </div>
        </section>
        <section className="section-pad">
          <div className="section-inner room-not-found">
            <p>{tr(t.rooms.notFound, lang)}</p>
            <Link className="primary-button" to="/rooms">
              <ArrowLeft size={16} /> {tr(t.rooms.backToRooms, lang)}
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const roomName = tr(room.name, lang);
  const roomDesc = tr(room.desc, lang);
  const shareText = `${roomName} · ${room.bed} · ${tr(room.view, lang)} · ETB ${room.price.toLocaleString()}/night — Lema Hotel Hossana`;
  const shareRichPayload = `${shareText}\n${shareUrl}\n${roomImageUrl}`;
  const { id: youtubeId, isPortraitSource } = parseYouTubeVideo(room.videoUrl);
  const storyEmbedUrl = buildStoryEmbedUrl(youtubeId);
  const otherRooms = rooms.filter((r) => r.id !== room.id).slice(0, 3);

  const copyText = async (text: string, feedbackMessage?: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const input = document.createElement('input');
        input.value = text;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      if (feedbackMessage) {
        setShareNote(feedbackMessage);
      }
    } catch {
      setShareNote(shareUrl);
    }
  };

  const tryNativeShareWithImage = async (): Promise<boolean> => {
    if (typeof navigator === 'undefined' || !navigator.share) return false;
    try {
      const response = await fetch(room.image);
      const blob = await response.blob();
      const ext = blob.type.includes('png') ? 'png' : blob.type.includes('jpeg') ? 'jpg' : 'webp';
      const imageFile = new File([blob], `${room.id}.${ext}`, { type: blob.type || 'image/webp' });
      const shareData: ShareData = {
        title: `${roomName} · Lema Hotel`,
        text: shareText,
        url: shareUrl,
        files: [imageFile],
      };

      if (navigator.canShare?.({ files: [imageFile] })) {
        await navigator.share(shareData);
        return true;
      }
    } catch {
      // Fall back to social URL / clipboard copy if Web Share with files is canceled or unsupported
    }
    return false;
  };

  const handleSocialShare = async (platform: 'facebook' | 'telegram' | 'imo' | 'instagram') => {
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedText = encodeURIComponent(shareText);

    if (platform === 'facebook') {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }

    if (platform === 'telegram') {
      window.open(
        `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }

    if (platform === 'imo') {
      const sharedNatively = await tryNativeShareWithImage();
      if (sharedNatively) return;
      await copyText(shareRichPayload, 'Room link, details & photo link copied — paste into imo to share.');
      window.open('https://imo.im/', '_blank', 'noopener,noreferrer');
      return;
    }

    if (platform === 'instagram') {
      const sharedNatively = await tryNativeShareWithImage();
      if (sharedNatively) return;
      await copyText(shareRichPayload, 'Room link, details & photo link copied — paste into Instagram to share.');
      window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <main>
      <section className="room-hero" style={{ backgroundImage: `url(${room.image})` }}>
        <div className="room-hero-overlay" />
        <div className="room-hero-content">
          <p className="eyebrow light">{tr(t.sections.stayEyebrow, lang)}</p>
          <h1>{roomName}</h1>
          <p className="room-hero-meta">
            {room.bed} · {tr(room.view, lang)} · {room.size}
          </p>
        </div>
      </section>

      <section className="room-single-section section-pad">
        <div className="section-inner">
          <div className="room-single-topbar">
            <Link className="room-back-link" to="/rooms">
              <ArrowLeft size={16} /> {tr(t.rooms.backToRooms, lang)}
            </Link>
            <button
              type="button"
              className="room-share-btn"
              onClick={() => setShareOpen(true)}
            >
              <Share2 size={16} /> {tr(t.rooms.shareRoom, lang)}
            </button>
          </div>

          <div className="room-single-grid">
            <div className="room-single-details">
              <div className="room-single-copy-card">
                <div className="room-single-badges">
                  <span className="room-single-num">0{roomIndex + 1}</span>
                  <span className={`room-badge room-badge-inline ${room.available ? 'available' : 'taken'}`}>
                    {room.available ? (
                      <>
                        <Check size={13} /> {tr(t.rooms.available, lang)}
                      </>
                    ) : (
                      <>
                        <X size={13} /> {tr(t.rooms.taken, lang)}
                      </>
                    )}
                  </span>
                </div>

                <div className="room-detail-head">
                  <div>
                    <p className="eyebrow">{tr(t.sections.stayEyebrow, lang)}</p>
                    <h2>{roomName}</h2>
                  </div>
                  <div className="room-price-tag">
                    {tr(t.rooms.from, lang)} <strong>ETB {room.price.toLocaleString()}</strong>
                    <small>{tr(t.rooms.perNight, lang)}</small>
                  </div>
                </div>

                <p className="room-single-desc">{tr(room.desc, lang)}</p>

                <div className="room-detail-meta">
                  <span>{room.bed}</span>
                  <span>{tr(room.view, lang)}</span>
                  <span>
                    <Maximize2 size={12} /> {room.size}
                  </span>
                </div>

                <div className="room-amenities">
                  <p className="eyebrow">{tr(t.rooms.amenities, lang)}</p>
                  <div className="amenity-chips">
                    {room.amenities.map((amenity) => (
                      <span key={amenity}>{amenity}</span>
                    ))}
                  </div>
                </div>

                <div className="room-single-actions">
                  <button
                    type="button"
                    className={room.available ? 'primary-button' : 'primary-button disabled'}
                    onClick={room.available ? onBook : undefined}
                    disabled={!room.available}
                  >
                    {room.available ? (
                      <>
                        {tr(t.rooms.bookThis, lang)} <ArrowUpRight size={17} />
                      </>
                    ) : (
                      tr(t.rooms.taken, lang)
                    )}
                  </button>
                  <button
                    type="button"
                    className="room-share-btn"
                    onClick={() => setShareOpen(true)}
                  >
                    <Share2 size={16} /> {tr(t.rooms.shareRoom, lang)}
                  </button>
                </div>
              </div>
            </div>

            <aside className="room-story-column">
              <div className="room-story-heading">
                <p className="eyebrow">
                  <Sparkles size={12} /> {tr(t.rooms.storyEyebrow, lang)}
                </p>
                <span>{tr(t.rooms.storyCaption, lang)}</span>
              </div>

              <div className="room-story-frame">
                <div className="room-story-progress" aria-hidden="true">
                  <span className="room-story-bar is-animating" />
                  <span className="room-story-bar" />
                  <span className="room-story-bar" />
                </div>

                <div className="room-story-header">
                  <img src="/logo.png" alt="" className="room-story-avatar" />
                  <div className="room-story-meta">
                    <strong>{roomName}</strong>
                    <small>Lema Hotel · Hossana</small>
                  </div>
                  <span className="room-story-pill">Story</span>
                </div>

                <div className="room-story-viewport" aria-hidden="true">
                  <iframe
                    src={storyEmbedUrl}
                    title={`${roomName} video preview`}
                    className={isPortraitSource ? 'room-story-video is-portrait' : 'room-story-video is-landscape'}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    tabIndex={-1}
                  />
                </div>

                <div className="room-story-footer">
                  <p>{room.bed} · {tr(room.view, lang)} · {room.size}</p>
                  <span>{tr(t.rooms.from, lang)} ETB {room.price.toLocaleString()}</span>
                </div>
              </div>
            </aside>
          </div>

          <div className="room-related">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{tr(t.sections.stayEyebrow, lang)}</p>
                <h2>{tr(t.rooms.title, lang)}</h2>
              </div>
              <Link className="text-link" to="/rooms">
                {tr(t.sections.viewAll, lang)} <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="rooms-grid">
              {otherRooms.map((item) => (
                <Link key={item.id} to={`/rooms/${item.id}`} className="room-detail-card room-related-card">
                  <div className="room-detail-image">
                    <img src={item.image} alt={tr(item.name, lang)} />
                    <span className={`room-badge ${item.available ? 'available' : 'taken'}`}>
                      {item.available ? (
                        <>
                          <Check size={13} /> {tr(t.rooms.available, lang)}
                        </>
                      ) : (
                        <>
                          <X size={13} /> {tr(t.rooms.taken, lang)}
                        </>
                      )}
                    </span>
                  </div>
                  <div className="room-detail-body">
                    <div className="room-detail-head">
                      <h3>{tr(item.name, lang)}</h3>
                      <div className="room-price-tag">
                        {tr(t.rooms.from, lang)} <strong>ETB {item.price.toLocaleString()}</strong>
                        <small>{tr(t.rooms.perNight, lang)}</small>
                      </div>
                    </div>
                    <div className="room-detail-meta">
                      <span>{item.bed}</span>
                      <span>{tr(item.view, lang)}</span>
                      <span>{item.size}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="share-dialog"
        aria-labelledby={shareTitleId}
        onClose={() => setShareOpen(false)}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="share-dialog-card">
          <div className="share-dialog-head">
            <div>
              <p className="eyebrow">{roomName}</p>
              <h1 id={shareTitleId}>{tr(t.rooms.shareTitle, lang)}</h1>
            </div>
            <button
              type="button"
              className="share-dialog-close"
              onClick={() => setShareOpen(false)}
              aria-label="Close share modal"
              autoFocus
            >
              <X size={18} />
            </button>
          </div>

          <p className="share-dialog-desc">{tr(t.rooms.shareDesc, lang)}</p>

          <div className="share-preview-card">
            <img src={room.image} alt={roomName} />
            <div className="share-preview-body">
              <strong>{roomName}</strong>
              <p>{roomDesc}</p>
              <span>
                {room.bed} · {tr(room.view, lang)} · ETB {room.price.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="share-social-grid">
            <button
              type="button"
              className="share-social-btn is-facebook"
              onClick={() => handleSocialShare('facebook')}
            >
              <span className="share-social-icon">
                <FacebookIcon />
              </span>
              <span>Facebook</span>
            </button>

            <button
              type="button"
              className="share-social-btn is-telegram"
              onClick={() => handleSocialShare('telegram')}
            >
              <span className="share-social-icon">
                <TelegramIcon />
              </span>
              <span>Telegram</span>
            </button>

            <button
              type="button"
              className="share-social-btn is-imo"
              onClick={() => handleSocialShare('imo')}
            >
              <span className="share-social-icon">
                <ImoIcon />
              </span>
              <span>imo</span>
            </button>

            <button
              type="button"
              className="share-social-btn is-instagram"
              onClick={() => handleSocialShare('instagram')}
            >
              <span className="share-social-icon">
                <InstagramIcon />
              </span>
              <span>Instagram</span>
            </button>
          </div>

          <div className="share-copy-box">
            <input
              type="text"
              readOnly
              value={shareUrl}
              aria-label="Room share link"
              onFocus={(e) => e.currentTarget.select()}
            />
            <button
              type="button"
              className="share-copy-btn"
              onClick={() => copyText(shareUrl)}
            >
              {copied ? (
                <>
                  <Check size={15} /> {tr(t.rooms.linkCopied, lang)}
                </>
              ) : (
                <>
                  <Copy size={15} /> {tr(t.rooms.copyLink, lang)}
                </>
              )}
            </button>
          </div>

          {shareNote && <p className="share-dialog-status">{shareNote}</p>}
        </div>
      </dialog>
    </main>
  );
}

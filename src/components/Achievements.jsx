import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrophy, FaMedal, FaAward, FaFlag, FaShieldAlt, FaGamepad, FaPlus, FaCamera, FaTimes, FaTrash, FaEdit, FaImage, FaLock, FaUndo, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { achievements as defaultAchievements, ctfParticipations, otherActivities } from '../data/resumeData';
import './Achievements.css';

const rankMeta = {
  'Hall of Fame': { icon: FaShieldAlt, color: 'var(--color-primary)', bg: 'rgba(0, 255, 136, 0.1)' },
  '1st': { icon: FaTrophy, color: 'var(--color-primary)', bg: 'rgba(0, 255, 136, 0.08)' },
  '2nd': { icon: FaMedal, color: 'var(--color-text-primary)', bg: 'rgba(255, 255, 255, 0.05)' },
  '3rd': { icon: FaAward, color: 'var(--color-text-secondary)', bg: 'rgba(255, 255, 255, 0.03)' },
  'Top 10': { icon: FaFlag, color: 'var(--color-primary)', bg: 'rgba(0, 255, 136, 0.06)' },
  'Top 15': { icon: FaFlag, color: 'var(--color-primary)', bg: 'rgba(0, 255, 136, 0.06)' },
};

const LOCAL_STORAGE_KEY = 'v1k_achievements_list';
const SECRET_PIN_HASH = 'ef0b489c33b4d90ab51c5c32a89ac60f0e85fc69297a117b279df272d19675d0';

const hashInput = async (str) => {
  const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str.trim()));
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

const Achievements = () => {
  const [items, setItems] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null); // Item being edited
  const [photoPreview, setPhotoPreview] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    rank: '1st',
    detail: '',
    highlight: true,
    photo: '',
  });

  // Load initial + stored achievements
  useEffect(() => {
    try {
      const isOwner = sessionStorage.getItem('v1k_is_owner');
      if (isOwner === 'true') {
        setIsAdmin(true);
      }

      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setItems(JSON.parse(stored));
      } else {
        // Assign default IDs
        const initial = defaultAchievements.map((item, idx) => ({
          ...item,
          id: `def_${idx}_${Date.now()}`,
        }));
        setItems(initial);
      }
    } catch {
      setItems(defaultAchievements);
    }
  }, []);

  // Save items array to localStorage whenever modified
  const saveItems = (newItems) => {
    setItems(newItems);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newItems));
    } catch (err) {
      console.error(err);
    }
  };

  // Global Keyboard Shortcut: Ctrl + Shift + A (or Cmd + Shift + A)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (isAdmin) {
          setIsAdmin(false);
          sessionStorage.removeItem('v1k_is_owner');
        } else {
          setIsPinModalOpen(true);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAdmin]);

  // Authenticate PIN
  const handlePinSubmit = async (e) => {
    e.preventDefault();
    const hashed = await hashInput(pinInput);
    if (hashed === SECRET_PIN_HASH) {
      setIsAdmin(true);
      sessionStorage.setItem('v1k_is_owner', 'true');
      setIsPinModalOpen(false);
      setPinInput('');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  // Open Create Modal
  const handleOpenCreateModal = () => {
    setEditingItem(null);
    setFormData({ title: '', rank: '1st', detail: '', highlight: true, photo: '' });
    setIsModalOpen(true);
  };

  // Open Edit Modal for any item
  const handleOpenEditModal = (item, e) => {
    e.stopPropagation();
    setEditingItem(item);
    setFormData({
      title: item.title,
      rank: item.rank || '1st',
      detail: item.detail || '',
      highlight: !!item.highlight,
      photo: item.photo || '',
    });
    setIsModalOpen(true);
  };

  // Submit Create or Edit
  const handleSaveAchievement = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingItem) {
      // Update existing item
      const updated = items.map((it) =>
        it.id === editingItem.id
          ? {
              ...it,
              title: formData.title.trim(),
              rank: formData.rank,
              detail: formData.detail.trim() || `${formData.rank} Place`,
              highlight: formData.highlight,
              photo: formData.photo || null,
            }
          : it
      );
      saveItems(updated);
    } else {
      // Create new item
      const newItem = {
        id: `custom_${Date.now()}`,
        title: formData.title.trim(),
        rank: formData.rank,
        detail: formData.detail.trim() || `${formData.rank} Place`,
        highlight: formData.highlight,
        photo: formData.photo || null,
      };
      saveItems([newItem, ...items]);
    }

    setIsModalOpen(false);
    setEditingItem(null);
  };

  // Delete item
  const handleDeleteItem = (id, e) => {
    e.stopPropagation();
    const updated = items.filter((it) => it.id !== id);
    saveItems(updated);
  };

  // Move item up in the list
  const handleMoveUp = (id, e) => {
    e.stopPropagation();
    const idx = items.findIndex((it) => it.id === id);
    if (idx <= 0) return;
    const newItems = [...items];
    const temp = newItems[idx];
    newItems[idx] = newItems[idx - 1];
    newItems[idx - 1] = temp;
    saveItems(newItems);
  };

  // Move item down in the list
  const handleMoveDown = (id, e) => {
    e.stopPropagation();
    const idx = items.findIndex((it) => it.id === id);
    if (idx === -1 || idx >= items.length - 1) return;
    const newItems = [...items];
    const temp = newItems[idx];
    newItems[idx] = newItems[idx + 1];
    newItems[idx + 1] = temp;
    saveItems(newItems);
  };

  // Reset to default resume data
  const handleResetDefaults = () => {
    const initial = defaultAchievements.map((item, idx) => ({
      ...item,
      id: `def_${idx}_${Date.now()}`,
    }));
    saveItems(initial);
  };

  // Convert uploaded file to base64
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const featured = items.filter((a) => a.highlight);
  const others = items.filter((a) => !a.highlight);

  return (
    <section className="achievements section" id="achievements">
      <div className="container">
        <div className="section-header">
          <div className="achievements__header-top">
            <motion.span
              className="section-label"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              // Hall of Fame
            </motion.span>

            {/* ONLY VISIBLE WHEN OWNER MODE IS UNLOCKED */}
            {isAdmin ? (
              <div className="achievements__admin-badge-group">
                <span className="achievements__owner-tag">[ OWNER MODE ACTIVE ]</span>
                <button className="achievements__reset-btn" onClick={handleResetDefaults} title="Reset list to default data">
                  <FaUndo size={11} /> Reset Defaults
                </button>
                <button className="achievements__add-btn" onClick={handleOpenCreateModal}>
                  <FaPlus size={12} /> Add Achievement
                </button>
              </div>
            ) : (
              <button
                className="achievements__secret-trigger"
                onClick={() => setIsPinModalOpen(true)}
                title="Owner Login (Ctrl + Shift + A)"
              >
                <FaLock size={12} />
              </button>
            )}
          </div>

          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            achievements.unlock()
          </motion.h2>
        </div>

        {/* Featured Wins */}
        <div className="achievements__featured">
          {featured.map((a, i) => {
            const meta = rankMeta[a.rank] || rankMeta['1st'];
            const Icon = meta.icon;
            return (
              <motion.div
                layout
                key={a.id || i}
                className={`achievements__featured-card glass-card ${a.photo ? 'has-photo' : ''}`}
                style={{ '--rank-color': meta.color, '--rank-bg': meta.bg }}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                onClick={() => a.photo && setPhotoPreview(a.photo)}
              >
                <div className="achievements__rank-badge">
                  <Icon size={26} />
                </div>
                <div className="achievements__info">
                  <div className="achievements__title-row">
                    <h3 className="achievements__title">{a.title}</h3>
                    {a.photo && (
                      <span className="achievements__photo-badge" title="Click to view photo">
                        <FaCamera size={12} /> Photo
                      </span>
                    )}
                  </div>
                  <p className="achievements__detail">{a.detail}</p>
                </div>

                {/* Edit, Move & Delete Action Buttons in Admin Mode */}
                {isAdmin && (
                  <div className="achievements__card-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      className="achievements__action-btn achievements__action-btn--move"
                      onClick={(e) => handleMoveUp(a.id, e)}
                      title="Move Up"
                    >
                      <FaArrowUp size={10} />
                    </button>
                    <button
                      className="achievements__action-btn achievements__action-btn--move"
                      onClick={(e) => handleMoveDown(a.id, e)}
                      title="Move Down"
                    >
                      <FaArrowDown size={10} />
                    </button>
                    <button
                      className="achievements__action-btn achievements__action-btn--edit"
                      onClick={(e) => handleOpenEditModal(a, e)}
                      title="Edit Achievement"
                    >
                      <FaEdit size={11} />
                    </button>
                    <button
                      className="achievements__action-btn achievements__action-btn--delete"
                      onClick={(e) => handleDeleteItem(a.id, e)}
                      title="Delete Achievement"
                    >
                      <FaTrash size={11} />
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Other Placements */}
        <div className="achievements__grid">
          {others.map((a, i) => {
            const meta = rankMeta[a.rank] || rankMeta['Top 10'];
            const Icon = meta.icon;
            return (
              <motion.div
                layout
                key={a.id || i}
                className={`achievements__card glass-card ${a.photo ? 'has-photo' : ''}`}
                style={{ '--rank-color': meta.color, '--rank-bg': meta.bg }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.06 }}
                onClick={() => a.photo && setPhotoPreview(a.photo)}
              >
                <div className="achievements__card-icon">
                  <Icon size={18} />
                </div>
                <div className="achievements__card-content">
                  <h4 className="achievements__card-title">{a.title}</h4>
                  <span className="achievements__card-detail">{a.detail}</span>
                </div>
                {a.photo && (
                  <span className="achievements__photo-badge-sm">
                    <FaCamera size={10} />
                  </span>
                )}

                {/* Edit, Move & Delete Action Buttons in Admin Mode */}
                {isAdmin && (
                  <div className="achievements__card-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      className="achievements__action-btn achievements__action-btn--move"
                      onClick={(e) => handleMoveUp(a.id, e)}
                      title="Move Up"
                    >
                      <FaArrowUp size={10} />
                    </button>
                    <button
                      className="achievements__action-btn achievements__action-btn--move"
                      onClick={(e) => handleMoveDown(a.id, e)}
                      title="Move Down"
                    >
                      <FaArrowDown size={10} />
                    </button>
                    <button
                      className="achievements__action-btn achievements__action-btn--edit"
                      onClick={(e) => handleOpenEditModal(a, e)}
                      title="Edit Achievement"
                    >
                      <FaEdit size={11} />
                    </button>
                    <button
                      className="achievements__action-btn achievements__action-btn--delete"
                      onClick={(e) => handleDeleteItem(a.id, e)}
                      title="Delete Achievement"
                    >
                      <FaTrash size={11} />
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* CTF Participations */}
        <motion.div
          className="achievements__ctf-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="achievements__sub-title">
            <FaGamepad size={18} />
            CTF Participations
          </h3>
          <div className="achievements__ctf-tags">
            {ctfParticipations.map((ctf, i) => (
              <span key={i} className="achievements__ctf-tag glow-tag">
                {ctf}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Other Activities */}
        <motion.div
          className="achievements__activities"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {otherActivities.map((act, i) => (
            <p key={i} className="achievements__activity">
              → {act}
            </p>
          ))}
        </motion.div>
      </div>

      {/* Owner PIN Authentication Modal */}
      <AnimatePresence>
        {isPinModalOpen && (
          <div className="achievements__modal-backdrop" onClick={() => setIsPinModalOpen(false)}>
            <motion.div
              className="pin-modal glass-card"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={pinError ? { x: [-10, 10, -8, 8, -4, 4, 0], opacity: 1, scale: 1, y: 0 } : { opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pin-modal__bar">
                <div className="pin-modal__dots">
                  <span className="pin-dot pin-dot--red" onClick={() => setIsPinModalOpen(false)} />
                  <span className="pin-dot pin-dot--yellow" />
                  <span className="pin-dot pin-dot--green" />
                </div>
                <span className="pin-modal__bar-title">auth-guard@v1k-terminal:~</span>
                <button className="pin-modal__close" onClick={() => setIsPinModalOpen(false)}>
                  <FaTimes size={14} />
                </button>
              </div>

              <div className="pin-modal__body">
                <div className="pin-modal__icon-ring">
                  <FaLock size={22} />
                </div>
                <h4 className="pin-modal__heading">OWNER ACCESS SYSTEM</h4>
                <p className="pin-modal__subheading">Enter security PIN to enable Hall of Fame Editor</p>

                <form onSubmit={handlePinSubmit} className="pin-modal__form">
                  <div className="pin-modal__input-wrapper">
                    <span className="pin-modal__prompt-symbol">$</span>
                    <input
                      id="pinInput"
                      type="password"
                      maxLength={10}
                      placeholder="ENTER PIN..."
                      value={pinInput}
                      onChange={(e) => {
                        setPinInput(e.target.value);
                        if (pinError) setPinError(false);
                      }}
                      autoFocus
                      required
                    />
                  </div>

                  {pinError && (
                    <motion.div
                      className="pin-modal__error-badge"
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      [!] ACCESS DENIED — INVALID PIN KEY
                    </motion.div>
                  )}

                  <div className="pin-modal__actions">
                    <button type="button" className="pin-modal__btn-secondary" onClick={() => setIsPinModalOpen(false)}>
                      Cancel
                    </button>
                    <button type="submit" className="pin-modal__btn-primary">
                      Unlock Editor
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add / Edit Achievement Form Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="achievements__modal-backdrop" onClick={() => setIsModalOpen(false)}>
            <motion.div
              className="achievements__modal glass-card"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="achievements__modal-header">
                <h3>{editingItem ? '✏️ Edit Achievement' : '+ Add New Achievement'}</h3>
                <button onClick={() => setIsModalOpen(false)} aria-label="Close">
                  <FaTimes size={16} />
                </button>
              </div>

              <form onSubmit={handleSaveAchievement} className="achievements__form">
                <div className="achievements__form-group">
                  <label htmlFor="title">CTF / Competition Name</label>
                  <input
                    id="title"
                    type="text"
                    placeholder="e.g. DEFCON 2026 CTF"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div className="achievements__form-row">
                  <div className="achievements__form-group">
                    <label htmlFor="rank">Rank / Placement</label>
                    <select
                      id="rank"
                      value={formData.rank}
                      onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                    >
                      <option value="Hall of Fame">Hall of Fame</option>
                      <option value="1st">1st Place (Winner)</option>
                      <option value="2nd">2nd Place</option>
                      <option value="3rd">3rd Place</option>
                      <option value="Top 10">Top 10 Finish</option>
                      <option value="Top 15">Top 15 Finish</option>
                    </select>
                  </div>

                  <div className="achievements__form-group">
                    <label htmlFor="detail">Details / Score</label>
                    <input
                      id="detail"
                      type="text"
                      placeholder="e.g. Winner (1/300+ Teams)"
                      value={formData.detail}
                      onChange={(e) => setFormData({ ...formData, detail: e.target.value })}
                    />
                  </div>
                </div>

                <div className="achievements__form-group">
                  <label>Competition Photo / Certificate (Optional)</label>
                  <div className="achievements__photo-options">
                    <label className="achievements__upload-btn">
                      <FaImage size={14} /> Upload Photo
                      <input type="file" accept="image/*" onChange={handleFileUpload} hidden />
                    </label>
                    <span className="achievements__or">or</span>
                    <input
                      type="url"
                      placeholder="Paste Image URL"
                      value={formData.photo}
                      onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                    />
                  </div>
                  {formData.photo && (
                    <div className="achievements__photo-preview">
                      <img src={formData.photo} alt="Preview" />
                      <button type="button" onClick={() => setFormData({ ...formData, photo: '' })}>
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                <div className="achievements__checkbox-group">
                  <label>
                    <input
                      type="checkbox"
                      checked={formData.highlight}
                      onChange={(e) => setFormData({ ...formData, highlight: e.target.checked })}
                    />
                    Feature prominently at top (1st/2nd place banner)
                  </label>
                </div>

                <div className="achievements__modal-actions">
                  <button type="button" className="achievements__btn-cancel" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="achievements__btn-submit">
                    {editingItem ? 'Update Achievement' : 'Save Achievement'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Full-Screen Photo Viewer Lightbox */}
      <AnimatePresence>
        {photoPreview && (
          <div className="achievements__photo-lightbox" onClick={() => setPhotoPreview(null)}>
            <motion.div
              className="achievements__lightbox-content"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="achievements__lightbox-close" onClick={() => setPhotoPreview(null)}>
                <FaTimes size={20} />
              </button>
              <img src={photoPreview} alt="Achievement Photo" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;

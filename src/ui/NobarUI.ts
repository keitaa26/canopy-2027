import {
  ACCESSORIES,
  createDefaultProfile,
  EYE_COLORS,
  generatePrivateRoomCode,
  getHairStylesForGender,
  getOutfitsForGender,
  HAIR_COLORS,
  loadSavedProfile,
  makePrivateRoomInfo,
  makePublicRoomInfo,
  QUICK_EMOTES,
  sanitizeRoomCode,
  saveProfile,
  SKIN_TONES,
} from '../avatar/AvatarCatalog';
import { drawChibiAvatar } from '../avatar/AvatarRenderer';
import type {
  AvatarGender,
  AvatarProfile,
  ChatMessage,
  ConnectionMode,
  ConnectionStatus,
  RoomInfo,
} from '../types/nobar';

export interface NobarUICallbacks {
  onEnterRoom: (room: RoomInfo, profile: AvatarProfile) => void;
  onUpdateProfile: (profile: AvatarProfile) => void;
  onSendChat: (text: string) => void;
  onSendEmote: (emoji: string) => void;
  getLocalClientId: () => string;
}

type ModalMode = 'lobby' | 'edit-avatar';

export class NobarUI {
  private readonly callbacks: NobarUICallbacks;

  private readonly modal: HTMLElement;
  private readonly modalTitle: HTMLElement;
  private readonly btnModalClose: HTMLButtonElement;
  private readonly previewCanvas: HTMLCanvasElement;
  private readonly previewCtx: CanvasRenderingContext2D;

  private readonly nicknameInput: HTMLInputElement;
  private readonly btnMale: HTMLButtonElement;
  private readonly btnFemale: HTMLButtonElement;
  private readonly skinSwatches: HTMLElement;
  private readonly eyeSwatches: HTMLElement;
  private readonly hairStyles: HTMLElement;
  private readonly hairSwatches: HTMLElement;
  private readonly outfitList: HTMLElement;
  private readonly accessoryList: HTMLElement;

  private readonly roomSection: HTMLElement;
  private readonly saveAvatarSection: HTMLElement;
  private readonly btnJoinPublic: HTMLButtonElement;
  private readonly btnCreatePrivate: HTMLButtonElement;
  private readonly roomCodeInput: HTMLInputElement;
  private readonly btnJoinPrivate: HTMLButtonElement;
  private readonly btnSaveAvatar: HTMLButtonElement;

  private readonly roomHud: HTMLElement;
  private readonly connDot: HTMLElement;
  private readonly roomLabel: HTMLElement;
  private readonly onlineCount: HTMLElement;
  private readonly btnCopyInvite: HTMLButtonElement;
  private readonly btnEditAvatar: HTMLButtonElement;
  private readonly btnSwitchRoom: HTMLButtonElement;

  private readonly chatPanel: HTMLElement;
  private readonly btnChatToggle: HTMLButtonElement;
  private readonly btnChatClose: HTMLButtonElement;
  private readonly chatUnread: HTMLElement;
  private readonly chatRoomTitle: HTMLElement;
  private readonly chatMessages: HTMLElement;
  private readonly emoteBar: HTMLElement;
  private readonly chatForm: HTMLFormElement;
  private readonly chatInput: HTMLInputElement;

  private readonly toolbar: HTMLElement;
  private readonly launchHint: HTMLElement;
  private readonly toast: HTMLElement;

  private draftProfile: AvatarProfile;
  private modalMode: ModalMode = 'lobby';
  private activeRoom: RoomInfo | null = null;
  private unreadCount = 0;
  private toastTimer: number | null = null;
  private previewAnimActive = true;

  constructor(callbacks: NobarUICallbacks, initialRoomCode: string | null) {
    this.callbacks = callbacks;

    this.modal = this.el('nobar-modal');
    this.modalTitle = this.el('modal-title');
    this.btnModalClose = this.el<HTMLButtonElement>('btn-modal-close');
    this.previewCanvas = this.el<HTMLCanvasElement>('avatar-preview-canvas');
    const pCtx = this.previewCanvas.getContext('2d');
    if (!pCtx) {
      throw new Error('Could not initialize avatar preview canvas context.');
    }
    this.previewCtx = pCtx;

    this.nicknameInput = this.el<HTMLInputElement>('nickname-input');
    this.btnMale = this.el<HTMLButtonElement>('btn-gender-male');
    this.btnFemale = this.el<HTMLButtonElement>('btn-gender-female');
    this.skinSwatches = this.el('skin-swatches');
    this.eyeSwatches = this.el('eye-swatches');
    this.hairStyles = this.el('hair-styles');
    this.hairSwatches = this.el('hair-swatches');
    this.outfitList = this.el('outfit-list');
    this.accessoryList = this.el('accessory-list');

    this.roomSection = this.el('room-section');
    this.saveAvatarSection = this.el('save-avatar-section');
    this.btnJoinPublic = this.el<HTMLButtonElement>('btn-join-public');
    this.btnCreatePrivate = this.el<HTMLButtonElement>('btn-create-private');
    this.roomCodeInput = this.el<HTMLInputElement>('room-code-input');
    this.btnJoinPrivate = this.el<HTMLButtonElement>('btn-join-private');
    this.btnSaveAvatar = this.el<HTMLButtonElement>('btn-save-avatar');

    this.roomHud = this.el('room-hud');
    this.connDot = this.el('conn-dot');
    this.roomLabel = this.el('room-label');
    this.onlineCount = this.el('online-count');
    this.btnCopyInvite = this.el<HTMLButtonElement>('btn-copy-invite');
    this.btnEditAvatar = this.el<HTMLButtonElement>('btn-edit-avatar');
    this.btnSwitchRoom = this.el<HTMLButtonElement>('btn-switch-room');

    this.chatPanel = this.el('chat-panel');
    this.btnChatToggle = this.el<HTMLButtonElement>('btn-chat-toggle');
    this.btnChatClose = this.el<HTMLButtonElement>('btn-chat-close');
    this.chatUnread = this.el('chat-unread');
    this.chatRoomTitle = this.el('chat-room-title');
    this.chatMessages = this.el('chat-messages');
    this.emoteBar = this.el('emote-bar');
    this.chatForm = this.el<HTMLFormElement>('chat-form');
    this.chatInput = this.el<HTMLInputElement>('chat-input');

    this.toolbar = this.el('toolbar');
    this.launchHint = this.el('launch-hint');
    this.toast = this.el('toast');

    this.draftProfile = loadSavedProfile() ?? createDefaultProfile('male', '');
    this.nicknameInput.value = this.draftProfile.nickname;

    if (initialRoomCode) {
      this.roomCodeInput.value = sanitizeRoomCode(initialRoomCode);
    }

    this.renderEmoteButtons();
    this.renderCreatorOptions();
    this.bindEvents();
    this.startPreviewLoop();
  }

  private el<T extends HTMLElement = HTMLElement>(id: string): T {
    const node = document.getElementById(id);
    if (!node) {
      throw new Error(`Missing required element #${id}`);
    }
    return node as T;
  }

  public isModalOpen(): boolean {
    return !this.modal.classList.contains('is-hidden');
  }

  private bindEvents(): void {
    this.nicknameInput.addEventListener('input', () => {
      this.draftProfile.nickname = this.nicknameInput.value.slice(0, 16);
    });

    this.btnMale.addEventListener('click', () => this.switchGender('male'));
    this.btnFemale.addEventListener('click', () => this.switchGender('female'));

    this.btnJoinPublic.addEventListener('click', () => this.enterRoom(makePublicRoomInfo()));
    this.btnCreatePrivate.addEventListener('click', () => {
      const code = generatePrivateRoomCode();
      this.roomCodeInput.value = code;
      this.enterRoom(makePrivateRoomInfo(code));
    });
    this.btnJoinPrivate.addEventListener('click', () => {
      const code = sanitizeRoomCode(this.roomCodeInput.value);
      if (code.length < 2) {
        this.showToast('Masukkan ID Room terlebih dulu');
        this.roomCodeInput.focus();
        return;
      }
      this.enterRoom(makePrivateRoomInfo(code));
    });
    this.roomCodeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.btnJoinPrivate.click();
      }
    });

    this.btnSaveAvatar.addEventListener('click', () => {
      const cleaned = this.ensureNickname();
      saveProfile(cleaned);
      this.callbacks.onUpdateProfile(cleaned);
      this.closeModal();
      this.showToast('Karakter chibi diperbarui!');
    });

    this.btnModalClose.addEventListener('click', () => this.closeModal());

    // HUD buttons
    this.btnCopyInvite.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.btnCopyInvite.addEventListener('click', (e) => {
      e.stopPropagation();
      this.copyInviteLink();
    });

    this.btnEditAvatar.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.btnEditAvatar.addEventListener('click', (e) => {
      e.stopPropagation();
      this.openModal('edit-avatar');
    });

    this.btnSwitchRoom.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.btnSwitchRoom.addEventListener('click', (e) => {
      e.stopPropagation();
      this.openModal('lobby');
    });

    // Chat panel controls
    this.chatPanel.addEventListener('pointerdown', (e) => e.stopPropagation());
    this.btnChatToggle.addEventListener('click', () => {
      this.chatPanel.classList.add('is-open');
      this.btnChatToggle.setAttribute('aria-expanded', 'true');
      this.unreadCount = 0;
      this.updateUnreadBadge();
      this.scrollChatBottom();
    });
    this.btnChatClose.addEventListener('click', () => {
      this.chatPanel.classList.remove('is-open');
      this.btnChatToggle.setAttribute('aria-expanded', 'false');
    });
    this.chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = this.chatInput.value.trim();
      if (!text) return;
      this.callbacks.onSendChat(text);
      this.chatInput.value = '';
    });
  }

  private ensureNickname(): AvatarProfile {
    let nick = this.nicknameInput.value.trim().slice(0, 16);
    if (!nick) {
      nick = `Tamu${Math.floor(10 + Math.random() * 89)}`;
      this.nicknameInput.value = nick;
    }
    this.draftProfile.nickname = nick;
    return { ...this.draftProfile };
  }

  private switchGender(gender: AvatarGender): void {
    if (this.draftProfile.gender === gender) return;
    this.draftProfile.gender = gender;
    this.draftProfile.hairStyle = getHairStylesForGender(gender)[0].id;
    this.draftProfile.outfitId = getOutfitsForGender(gender)[0].id;
    this.renderCreatorOptions();
  }

  private enterRoom(room: RoomInfo): void {
    const profile = this.ensureNickname();
    saveProfile(profile);
    this.activeRoom = room;

    // Update URL query param cleanly without page reload so invite sharing works immediately
    const url = new URL(window.location.href);
    if (room.type === 'private') {
      url.searchParams.set('room', room.code);
    } else {
      url.searchParams.delete('room');
    }
    window.history.replaceState({}, '', url.toString());

    this.roomLabel.textContent = room.type === 'private' ? `Privat: ${room.code}` : 'Publik';
    this.chatRoomTitle.textContent =
      room.type === 'private' ? `Chat All · ${room.code}` : 'Chat All · Publik';
    this.clearChatMessages();
    this.addSystemMessage(
      room.type === 'private'
        ? `Masuk room privat ${room.code}. Chat terpisah dari room lain.`
        : 'Masuk room publik. Semua orang di room ini bisa melihat chat ini.',
    );

    this.closeModal();
    this.roomHud.classList.remove('is-hidden');
    this.chatPanel.classList.remove('is-hidden');
    this.toolbar.classList.remove('is-hidden');
    this.launchHint.classList.remove('is-faded');
    window.setTimeout(() => this.launchHint.classList.add('is-faded'), 6500);

    this.callbacks.onEnterRoom(room, profile);
  }

  private openModal(mode: ModalMode): void {
    this.modalMode = mode;
    this.modal.classList.remove('is-hidden');
    this.previewAnimActive = true;

    const isEdit = mode === 'edit-avatar';
    this.modalTitle.textContent = isEdit ? 'Edit Karakter Chibi' : 'Buat Karakter Chibi';
    this.roomSection.classList.toggle('is-hidden', isEdit);
    this.saveAvatarSection.classList.toggle('is-hidden', !isEdit);
    this.btnModalClose.classList.toggle('is-hidden', !this.activeRoom);
    this.renderCreatorOptions();
  }

  private closeModal(): void {
    this.modal.classList.add('is-hidden');
    this.previewAnimActive = false;
  }

  public setConnectionStatus(_mode: ConnectionMode, status: ConnectionStatus): void {
    this.connDot.classList.remove('is-connecting', 'is-local');
    if (status === 'connecting') {
      this.connDot.classList.add('is-connecting');
    } else if (status === 'local') {
      this.connDot.classList.add('is-local');
    }
  }

  public setOnlineCount(count: number): void {
    this.onlineCount.textContent = `${count} online`;
  }

  public clearChatMessages(): void {
    this.chatMessages.innerHTML = '';
    this.unreadCount = 0;
    this.updateUnreadBadge();
  }

  public addSystemMessage(text: string): void {
    const div = document.createElement('div');
    div.className = 'chat-msg is-system';
    div.textContent = text;
    this.chatMessages.appendChild(div);
    this.scrollChatBottom();
  }

  public appendChatMessage(msg: ChatMessage): void {
    const div = document.createElement('div');
    if (msg.isSystem) {
      div.className = 'chat-msg is-system';
      div.textContent = msg.text;
    } else {
      const isSelf = msg.senderId === this.callbacks.getLocalClientId();
      div.className = isSelf ? 'chat-msg' : 'chat-msg is-remote';

      const nick = document.createElement('span');
      nick.className = 'chat-nick';
      nick.textContent = `${msg.nickname}:`;

      const body = document.createElement('span');
      body.textContent = msg.text;

      div.appendChild(nick);
      div.appendChild(body);
    }

    this.chatMessages.appendChild(div);
    while (this.chatMessages.children.length > 50) {
      this.chatMessages.removeChild(this.chatMessages.firstChild!);
    }
    this.scrollChatBottom();

    // Update unread badge on mobile if drawer is closed
    const isDrawerMode = window.innerWidth <= 768;
    if (isDrawerMode && !this.chatPanel.classList.contains('is-open')) {
      this.unreadCount++;
      this.updateUnreadBadge();
    }
  }

  public showToast(text: string): void {
    this.toast.textContent = text;
    this.toast.classList.remove('is-hidden');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toast.classList.add('is-hidden');
    }, 2400);
  }

  private copyInviteLink(): void {
    if (!this.activeRoom) return;
    const url = new URL(window.location.href);
    if (this.activeRoom.type === 'private') {
      url.searchParams.set('room', this.activeRoom.code);
    } else {
      url.searchParams.delete('room');
    }
    const shareUrl = url.toString();

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      void navigator.clipboard
        .writeText(shareUrl)
        .then(() => {
          this.showToast(
            this.activeRoom?.type === 'private'
              ? `Link room ${this.activeRoom.code} disalin!`
              : 'Link room publik disalin!',
          );
        })
        .catch(() => this.showToast(shareUrl));
    } else {
      this.showToast(shareUrl);
    }
  }

  private scrollChatBottom(): void {
    this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
  }

  private updateUnreadBadge(): void {
    this.chatUnread.textContent = String(this.unreadCount);
    this.chatUnread.classList.toggle('is-hidden', this.unreadCount === 0);
  }

  private renderEmoteButtons(): void {
    this.emoteBar.innerHTML = '';
    for (const emoji of QUICK_EMOTES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'emote-btn';
      btn.textContent = emoji;
      btn.title = `Kirim emote ${emoji}`;
      btn.addEventListener('click', () => {
        this.callbacks.onSendEmote(emoji);
      });
      this.emoteBar.appendChild(btn);
    }
  }

  private renderCreatorOptions(): void {
    const isMale = this.draftProfile.gender === 'male';
    this.btnMale.classList.toggle('is-active', isMale);
    this.btnFemale.classList.toggle('is-active', !isMale);

    // Skin tones
    this.skinSwatches.innerHTML = '';
    for (const tone of SKIN_TONES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn${this.draftProfile.skinTone === tone.hex ? ' is-active' : ''}`;
      btn.style.backgroundColor = tone.hex;
      btn.title = tone.label;
      btn.addEventListener('click', () => {
        this.draftProfile.skinTone = tone.hex;
        this.renderCreatorOptions();
      });
      this.skinSwatches.appendChild(btn);
    }

    // Eye colors
    this.eyeSwatches.innerHTML = '';
    const activeEye = this.draftProfile.eyeColor ?? EYE_COLORS[0].hex;
    for (const ec of EYE_COLORS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn${activeEye === ec.hex ? ' is-active' : ''}`;
      btn.style.backgroundColor = ec.hex;
      btn.title = ec.label;
      btn.addEventListener('click', () => {
        this.draftProfile.eyeColor = ec.hex;
        this.renderCreatorOptions();
      });
      this.eyeSwatches.appendChild(btn);
    }

    // Hair styles
    this.hairStyles.innerHTML = '';
    for (const hs of getHairStylesForGender(this.draftProfile.gender)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pill-btn${this.draftProfile.hairStyle === hs.id ? ' is-active' : ''}`;
      btn.textContent = hs.label;
      btn.addEventListener('click', () => {
        this.draftProfile.hairStyle = hs.id;
        this.renderCreatorOptions();
      });
      this.hairStyles.appendChild(btn);
    }

    // Hair colors
    this.hairSwatches.innerHTML = '';
    for (const hc of HAIR_COLORS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `swatch-btn${this.draftProfile.hairColor === hc.hex ? ' is-active' : ''}`;
      btn.style.backgroundColor = hc.hex;
      btn.title = hc.label;
      btn.addEventListener('click', () => {
        this.draftProfile.hairColor = hc.hex;
        this.renderCreatorOptions();
      });
      this.hairSwatches.appendChild(btn);
    }

    // Default outfits
    this.outfitList.innerHTML = '';
    for (const outfit of getOutfitsForGender(this.draftProfile.gender)) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pill-btn${this.draftProfile.outfitId === outfit.id ? ' is-active' : ''}`;
      btn.textContent = outfit.name;
      btn.addEventListener('click', () => {
        this.draftProfile.outfitId = outfit.id;
        this.renderCreatorOptions();
      });
      this.outfitList.appendChild(btn);
    }

    // Accessories
    this.accessoryList.innerHTML = '';
    for (const acc of ACCESSORIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pill-btn${this.draftProfile.accessoryId === acc.id ? ' is-active' : ''}`;
      btn.textContent = `${acc.emoji} ${acc.label}`;
      btn.addEventListener('click', () => {
        this.draftProfile.accessoryId = acc.id;
        this.renderCreatorOptions();
      });
      this.accessoryList.appendChild(btn);
    }

    void this.modalMode;
  }

  private startPreviewLoop(): void {
    const cssSize = 210;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.previewCanvas.width = Math.round(cssSize * dpr);
    this.previewCanvas.height = Math.round(cssSize * dpr);
    this.previewCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const draw = (ts: number): void => {
      if (this.previewAnimActive && this.isModalOpen()) {
        const ctx = this.previewCtx;
        ctx.clearRect(0, 0, cssSize, cssSize);
        drawChibiAvatar(
          ctx,
          cssSize * 0.5,
          cssSize * 0.91,
          1.36,
          this.draftProfile,
          {
            isMoving: false,
            facing: 1,
            cheering: false,
            waving: true,
            lookUpAmount: 0.12,
            isPreview: true,
          },
          ts / 1000,
          { r: 255, g: 222, b: 148 },
          0.35,
        );
      }
      window.requestAnimationFrame(draw);
    };
    window.requestAnimationFrame(draw);
  }
}

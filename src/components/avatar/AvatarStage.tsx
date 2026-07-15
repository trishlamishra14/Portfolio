import Image from 'next/image';
import ChatBubble from './ChatBubble';
import FloatingUI from './FloatingUI';

export default function AvatarStage() {
  return (
    <div className="avatar-stage">
      <div className="avatar-glow" aria-hidden="true" />
      <FloatingUI />
      <ChatBubble />
      <div className="avatar-frame">
        <Image
          src="/avatar.png"
          alt="Trishla — Creative AI Developer"
          width={1024}
          height={1536}
          className="avatar-img"
          priority
          quality={90}
          sizes="(max-width: 900px) 380px, 480px"
        />
      </div>
    </div>
  );
}

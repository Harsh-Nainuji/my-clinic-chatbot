const Message = ({ message }) => {
  const isUser = message.role === 'user';
  const hasVideo = message.parts.some((part) => part.inlineData);

  const bubbleStyles = isUser
    ? 'ml-auto bg-gradient-to-br from-primary/90 via-primary to-success text-white shadow-soft'
    : 'mr-auto border border-borderLight bg-white text-secondary shadow-soft';

  return (
    <div
      className={`max-w-xl rounded-3xl px-5 py-4 text-sm leading-relaxed ${bubbleStyles}`}
    >
      {message.parts.map((part, idx) => (
        <div key={idx} className="space-y-3">
          {part.text && (
            <p className="whitespace-pre-line">
              {part.text}
            </p>
          )}
          {part.inlineData && (
            <video
              controls
              className="mt-2 w-full overflow-hidden rounded-2xl border border-white/20"
              src={`data:${part.inlineData.mimeType};base64,${part.inlineData.data}`}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default Message;
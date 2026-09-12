function NeuralBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top Right Cyan Glow */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 dark:bg-cyan-500/15 blur-[120px]" />
      
      {/* Left Center Indigo Glow */}
      <div className="absolute top-[35%] left-[-15%] w-[600px] h-[600px] rounded-full bg-indigo-500/10 dark:bg-purple-600/15 blur-[140px]" />
      
      {/* Bottom Right Teal Glow */}
      <div className="absolute bottom-[-10%] right-[15%] w-[450px] h-[450px] rounded-full bg-emerald-500/10 dark:bg-teal-500/10 blur-[130px]" />

      {/* Cyberpunk Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }}
      />
    </div>
  );
}

export default NeuralBackground;

import React from 'react';
import { Trophy, ShieldCheck, Zap, Crown } from 'lucide-react';
import './Achievements.css';

const Achievements = () => {
  // Mock data representing your salon portfolio items as game rewards
  const achievementsList = [
    {
      id: "ACH-042",
      title: "Neon Overdrive Claws",
      category: "NAILS",
      description: "Equipped full set of holographic builder gel tips with glow-in-the-dark circuit line design.",
      rarity: "EPIC",
      xp: "500 XP",
      icon: <Zap size={20} />
    },
    {
      id: "ACH-109",
      title: "Apex Loc Matrix",
      category: "LOCTICIAN",
      description: "Successfully executed a flawless, precision-parted synthetic dreadlock installation.",
      rarity: "MYTHIC",
      xp: "1200 XP",
      icon: <Crown size={20} />
    },
    {
      id: "ACH-088",
      title: "Chrono Twist Overlord",
      category: "LOCTICIAN",
      description: "Completed a full structural retouch and deep-clean refresh on mature dreadlocks.",
      rarity: "RARE",
      xp: "350 XP",
      icon: <ShieldCheck size={20} />
    },
    {
      id: "ACH-015",
      title: "Glitch-Hop Braid Network",
      category: "LOCTICIAN",
      description: "Engineered ultra-clean Makeba box braids with custom purple neon tinsel extensions weave.",
      rarity: "LEGENDARY",
      xp: "850 XP",
      icon: <Trophy size={20} />
    }
  ];

  return (
    <section id="gallery" className="cyber-achievements">
      <div className="achievements-container">
        
        {/* Terminal Header */}
        <div className="achievements-header">
          <span className="terminal-prompt">SYSTEM@SALON_OS:~$ ./load_trophy_room.sh</span>
          <h2 className="achievements-title">UNLOCKED ACHIEVEMENTS</h2>
          <p className="achievements-subtitle">Visual proof of verified client style upgrades logged on the network.</p>
        </div>

        {/* Achievement Trophy Grid */}
        <div className="achievements-grid">
          {achievementsList.map((ach) => (
            <div key={ach.id} className={`achievement-card border-${ach.rarity.toLowerCase()}`}>
              
              {/* Image Box / Hologram Display */}
              <div className="achievement-img-wrapper">
                <div className="hologram-overlay"></div>
                <div className="achievement-placeholder-img">
                  {/* REPLACE THIS PLACEHOLDER WITH YOUR IMAGE TAG */}
                  <span className="img-fallback-text">{ach.title} IMAGE DATA</span>
                </div>
                <span className="achievement-id-tag">{ach.id}</span>
              </div>

              {/* Achievement Text & Badge Details */}
              <div className="achievement-info">
                <div className="badge-row">
                  <span className={`rarity-badge badge-${ach.rarity.toLowerCase()}`}>
                    {ach.icon} {ach.rarity}
                  </span>
                  <span className="category-tag">{ach.category}</span>
                </div>
                
                <h3 className="achievement-card-title">{ach.title}</h3>
                <p className="achievement-desc">{ach.description}</p>
                
                {/* Reward Metric Panel */}
                <div className="reward-panel">
                  <span className="reward-label">REWARD UNLOCKED:</span>
                  <span className="reward-xp">+{ach.xp}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;

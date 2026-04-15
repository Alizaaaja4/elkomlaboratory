"use client";
import { motion } from "framer-motion";
import { RadioTower, Radio, Activity, Zap } from "lucide-react";

export default function HeroAnimation() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "450px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "visible",
      }}
    >
      {/* Expanding Wave Rings */}
      {[1, 2, 3, 4, 5].map((ring) => (
        <motion.div
          key={ring}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 3.5, opacity: 0 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: ring * 0.6,
            ease: "easeOut",
          }}
          style={{
            position: "absolute",
            width: "140px",
            height: "140px",
            borderRadius: "50%",
            border: "1.5px dashed var(--brand)",
            zIndex: 1,
            opacity: 0.6,
          }}
        />
      ))}

      {/* Center Main Tower */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        style={{
          width: "120px",
          height: "120px",
          background: "var(--gradient-brand)",
          borderRadius: "30%", /* More like a node */
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "var(--shadow-brand), inset 0 0 20px rgba(255,255,255,0.4)",
          position: "relative",
          zIndex: 10,
          rotate: 45,
        }}
      >
        <motion.div style={{ rotate: -45 }}>
          <RadioTower size={56} color="white" />
        </motion.div>
      </motion.div>

      {/* Orbiting Satellite Nodes */}
      {[
        { id: 1, delay: 0, icon: <Radio size={16} color="var(--text-primary)" /> },
        { id: 2, delay: 1.5, icon: <Activity size={16} color="var(--text-primary)" /> },
        { id: 3, delay: 3, icon: <Zap size={16} color="var(--text-primary)" /> },
      ].map((node, i) => (
        <motion.div
          key={node.id}
          animate={{ rotate: 360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear", delay: node.delay }}
          style={{
            position: "absolute",
            width: "300px",
            height: "300px",
            zIndex: 5,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "-20px",
              left: "50%",
              width: "40px",
              height: "40px",
              background: "var(--bg-elevated)",
              border: "2px solid var(--brand)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: "translateX(-50%)",
              boxShadow: "0 0 15px var(--brand-glow)",
            }}
          >
             {/* Unrotate content so it stays upright */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear", delay: node.delay }}
              style={{ color: "var(--brand)" }}
            >
              {node.icon}
            </motion.div>
          </div>
        </motion.div>
      ))}

      {/* Inner fast orbit */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          width: "200px",
          height: "200px",
          border: "1px solid var(--border-card)",
          borderRadius: "50%",
          zIndex: 2,
        }}
      >
        <div style={{
          position: "absolute",
          top: "10%",
          left: "10%",
          width: "12px",
          height: "12px",
          background: "var(--brand-light)",
          borderRadius: "50%",
          boxShadow: "0 0 15px var(--brand-glow)"
        }} />
      </motion.div>

    </div>
  );
}

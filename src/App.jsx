import { useMemo, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { keyframes } from "@emotion/react";
import {
  Box, Button, CssBaseline, GlobalStyles, Paper, ThemeProvider, Typography, createTheme,
} from "@mui/material";
import { Heart, ChevronDown, Disc3, Sparkles, MailOpen } from "lucide-react";

/* ✏️ PERSONALIZA AQUÍ ------------------------------------------------ */
const CONFIG = {
  nombre: "Eva",
  firma: "Eithan",
  titulo: "Hice esto para ti.",
  carta: [
    "Mi hermosa Eva,",
    "Desde que nos conocimos todo es diferente, ahora sonrio y siento cosas por ti que nunca habia experimentado antes.",
    "Quice hacer esto solo para ti y quiza comprendas del porque mi demora al pedirtelo, pero quiero que sepas que yo tambien ya me muero de ganas por hacerlo",
    "Me basto poco tiempo para enamorarme de ti y saber que quiero estar contigo, porque eres la razón por la cual sonrio dia con dia y me haces sentir completo aunque no estes aqui.",
  ],
  // Spotify: abre la canción → Compartir → Copiar enlace. El ID es lo que va
  // después de /track/ y antes del "?"  Ej: open.spotify.com/track/ESTE_ES_EL_ID?si=...
  canciones: [
    { id: "10rzSpg3kTFSr5e5tFy60A", nota: "Tienes todo lo que quiero." },
    { id: "05xgON7xWm3yN1yarMHdBv", nota: "Lo encontre todo en ti." },
    { id: "55DyBUkjebkcYhDGfEXitR", nota: "Eres mi amor." },
  ],
  pregunta: "¿Quieres ser mi novia?",
  respuestaSi: "¡Dijiste que sí! 💖",
  textoFinal: "Prometo cuidarte, hacerte reír y hacerte muy feliz. Gracias por elegirme.",
};
/* ------------------------------------------------------------------- */

const NO_FRASES = ["No", "¿Segura? 🥺", "Piénsalo bien...", "Mira que me pongo triste", "Última oportunidad 😢", "Ya no tienes opción 😏"];
const script = "'Dancing Script', 'Segoe Script', 'Brush Script MT', cursive";

const theme = createTheme({
  palette: { mode: "dark", primary: { main: "#ff4d8d" }, background: { default: "#12060f" } },
  typography: { fontFamily: "'Poppins', 'Segoe UI', system-ui, sans-serif" },
  shape: { borderRadius: 24 },
});

const subir = keyframes`from{transform:translateY(0) rotate(0)}to{transform:translateY(-115vh) rotate(35deg)}`;
const brillo = keyframes`from{background-position:0% 50%}to{background-position:200% 50%}`;
const parpadeo = keyframes`0%,100%{opacity:.15}50%{opacity:1}`;
const blob = keyframes`0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(60px,-50px) scale(1.2)}`;
const girar = keyframes`to{transform:rotate(360deg)}`;
const latido = keyframes`0%,100%{transform:scale(1)}15%{transform:scale(1.25)}30%{transform:scale(1)}45%{transform:scale(1.18)}`;

const caer = keyframes`0%{transform:translate3d(0,-10vh,0) rotate(0)}50%{transform:translate3d(60px,55vh,0) rotate(200deg)}100%{transform:translate3d(-40px,112vh,0) rotate(420deg)}`;

const glass = {
  bgcolor: "rgba(255,255,255,0.07)",
  border: "1px solid rgba(255,255,255,0.16)",
  backdropFilter: "blur(18px)",
  boxShadow: "0 25px 60px rgba(0,0,0,.4)",
};
const titulo = {
  fontFamily: script, fontWeight: 700, lineHeight: 1.1,
  background: "linear-gradient(90deg,#ffd1e3,#ff4d8d,#ffb347,#ffd1e3)",
  backgroundSize: "200% auto", WebkitBackgroundClip: "text", backgroundClip: "text",
  color: "transparent", animation: `${brillo} 6s linear infinite`,
};

const Reveal = ({ children, delay = 0, y = 50 }) => (
  <motion.div
    initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, delay }}
    style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}
  >
    {children}
  </motion.div>
);

const Seccion = ({ children, sx }) => (
  <Box component="section" sx={{ position: "relative", zIndex: 1, minHeight: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4, px: 2, py: 10, textAlign: "center", ...sx }}>
    {children}
  </Box>
);

function Fondo() {
  const estrellas = useMemo(() => Array.from({ length: 70 }, () => ({ x: Math.random() * 100, y: Math.random() * 100, s: 1 + Math.random() * 2.5, d: 2 + Math.random() * 4, l: Math.random() * -6 })), []);
  const corazones = useMemo(() => Array.from({ length: 18 }, () => ({ x: Math.random() * 100, s: 14 + Math.random() * 26, d: 10 + Math.random() * 12, l: Math.random() * -20, o: 0.12 + Math.random() * 0.3 })), []);
  return (
    <Box aria-hidden sx={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none", background: "linear-gradient(160deg,#2a0f20,#12060f 55%,#0d0620)" }}>
      {[["#ff4d8d", "10%", "5%"], ["#a855f7", "60%", "65%"], ["#ff9f5a", "70%", "0%"]].map(([c, t, l], i) => (
        <Box key={i} sx={{ position: "absolute", top: t, left: l, width: 420, height: 420, borderRadius: "50%", bgcolor: c, opacity: 0.22, filter: "blur(110px)", animation: `${blob} ${14 + i * 4}s ease-in-out infinite` }} />
      ))}
      {estrellas.map((s, i) => (
        <Box key={i} sx={{ position: "absolute", left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, borderRadius: "50%", bgcolor: "#fff", animation: `${parpadeo} ${s.d}s ${s.l}s ease-in-out infinite` }} />
      ))}
      {corazones.map((h, i) => (
        <Box key={i} sx={{ position: "absolute", bottom: -60, left: `${h.x}%`, color: "#ff6fa5", opacity: h.o, display: "flex", animation: `${subir} ${h.d}s ${h.l}s linear infinite` }}>
          <Heart fill="currentColor" size={h.s} />
        </Box>
      ))}
    </Box>
  );
}

function Escribir({ texto, delay = 0.6 }) {
  return (
    <Typography sx={{ color: "#ffd1e3", fontWeight: 300, fontSize: { xs: "1rem", sm: "1.25rem" }, letterSpacing: 1 }}>
      {[...texto].map((c, i) => (
        <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + i * 0.045 }}>{c}</motion.span>
      ))}
    </Typography>
  );
}

const fechaHoy = new Date().toLocaleDateString("es", { day: "numeric", month: "long", year: "numeric" });

const Palabras = ({ texto, inicio }) =>
  texto.split(" ").map((w, i) => (
    <motion.span key={i} style={{ display: "inline-block", marginRight: "0.3em" }}
      initial={{ opacity: 0, filter: "blur(6px)", y: 6 }} animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ delay: inicio + i * 0.12, duration: 0.5 }}>{w}</motion.span>
  ));

const Sello = ({ size = 56 }) => (
  <Box sx={{ width: size, height: size, borderRadius: "50%", display: "grid", placeItems: "center", color: "#ffd9d9", background: "radial-gradient(circle at 35% 30%,#ff6b6b,#b3122f 60%,#6e0a1c)", boxShadow: "inset 0 -4px 8px rgba(0,0,0,.35), 0 6px 14px rgba(0,0,0,.45)", border: "3px solid rgba(255,255,255,.12)" }}>
    <Heart fill="currentColor" size={size * 0.45} />
  </Box>
);

function Carta() {
  const [fase, setFase] = useState(0); // 0 cerrado · 1 abriendo · 2 carta abierta
  const abrir = () => { if (fase) return; setFase(1); setTimeout(() => setFase(2), 2000); };
  let acc = 0.8;
  const bloques = CONFIG.carta.map((p) => { const ini = acc; acc += p.split(" ").length * 0.12 + 0.5; return { p, ini }; });

  return (
    <Box sx={{ width: "100%", maxWidth: 600, mx: "auto" }}>
      <AnimatePresence mode="wait">
        {fase < 2 ? (
          <motion.div key="sobre" exit={{ opacity: 0, y: 30, scale: 0.9 }} transition={{ duration: 0.5 }}>
            <Box onClick={abrir} sx={{ position: "relative", width: 320, height: 210, mx: "auto", mt: 16, cursor: fase ? "default" : "pointer", perspective: 1000, filter: "drop-shadow(0 30px 40px rgba(0,0,0,.5))" }}>
              <Box sx={{ position: "absolute", inset: 0, borderRadius: 2, background: "linear-gradient(135deg,#f7d7b5,#e8b98c)" }} />
              <motion.div animate={{ y: fase ? -120 : 0 }} transition={{ delay: 0.6, duration: 0.9, ease: "easeOut" }}
                style={{ position: "absolute", left: 18, right: 18, top: 14, height: 190, zIndex: 1, borderRadius: 6, background: "#fff8ee", padding: 16 }}>
                {[0, 1, 2, 3].map((i) => <Box key={i} sx={{ height: 6, mb: 1.6, width: `${90 - i * 12}%`, bgcolor: "#f0d9c8", borderRadius: 3 }} />)}
              </motion.div>
              <Box sx={{ position: "absolute", inset: 0, zIndex: 2, borderRadius: 2, background: "linear-gradient(135deg,#ffc9a1,#f0a877)", clipPath: "polygon(0 0,50% 56%,100% 0,100% 100%,0 100%)" }} />
              <motion.div animate={{ rotateX: fase ? 180 : 0 }} transition={{ duration: 0.7 }}
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "56%", transformOrigin: "top", zIndex: fase ? 0 : 3, background: "linear-gradient(180deg,#ffd8b8,#f3b184)", clipPath: "polygon(0 0,100% 0,50% 100%)" }} />
              <motion.div animate={fase ? { scale: 1.8, opacity: 0, rotate: 20 } : { scale: [1, 1.1, 1] }} transition={fase ? { duration: 0.5 } : { repeat: Infinity, duration: 1.8 }}
                style={{ position: "absolute", top: "56%", left: "50%", marginLeft: -28, marginTop: -28, zIndex: 4 }}>
                <Sello />
              </motion.div>
            </Box>
            {!fase && <Typography sx={{ mt: 4, color: "#ffd1e3", fontWeight: 300 }}>Toca el sello para abrir ✉️</Typography>}
          </motion.div>
        ) : (
          <motion.div key="hoja" initial={{ opacity: 0, y: 80, rotateX: -20, scale: 0.9 }} animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} transition={{ type: "spring", stiffness: 70, damping: 14 }} style={{ perspective: 1200 }}>
            <Paper elevation={0} sx={{
              position: "relative", textAlign: "left", color: "#3b2a2a", borderRadius: "6px", transform: "rotate(-.8deg)",
              pt: "44px", pb: "40px", pl: "72px", pr: { xs: "22px", sm: "40px" },
              fontFamily: script, fontSize: { xs: "1.35rem", sm: "1.6rem" }, lineHeight: "34px", backgroundColor: "#fff8ee",
              backgroundImage: "linear-gradient(90deg,transparent 54px,#f4a9b6 54px,#f4a9b6 56px,transparent 56px), repeating-linear-gradient(transparent 0 33px,#ecd2c0 33px 34px), radial-gradient(circle at 50% 0%,#fffdf8,#fbeedd 80%)",
              backgroundOrigin: "border-box, content-box, border-box",
              boxShadow: "0 40px 80px rgba(0,0,0,.55), inset 0 0 60px rgba(214,170,120,.25)",
            }}>
              <Box sx={{ position: "absolute", top: -14, left: "50%", ml: "-60px", width: 120, height: 30, transform: "rotate(-3deg)", opacity: 0.9, boxShadow: "0 2px 6px rgba(0,0,0,.25)", background: "repeating-linear-gradient(45deg,rgba(255,143,184,.85) 0 10px,rgba(255,200,220,.85) 10px 20px)" }} />
              <Box sx={{ position: "absolute", top: 12, left: 10, fontSize: "1.9rem", transform: "rotate(-15deg)", lineHeight: 1 }}>🌹</Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", mb: "34px", fontSize: ".85em", color: "#a07a6a" }}>
                <span>Para: {CONFIG.nombre} 💌</span><span>{fechaHoy}</span>
              </Box>
              {bloques.map(({ p, ini }, i) => (
                <Box component="p" key={i} sx={{ m: "0 0 34px" }}><Palabras texto={p} inicio={ini} /></Box>
              ))}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: acc, duration: 0.8 }} style={{ textAlign: "right", color: "#d8336f" }}>
                Con todo mi cariño,<br />{CONFIG.firma} ❤️
              </motion.div>
              <motion.div initial={{ scale: 3, opacity: 0, rotate: -40 }} animate={{ scale: 1, opacity: 1, rotate: -12 }} transition={{ delay: acc + 0.8, type: "spring", stiffness: 180, damping: 12 }} style={{ position: "absolute", left: 8, bottom: 22 }}>
                <Sello size={42} />
              </motion.div>
            </Paper>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
}

function Cancion({ c, n }) {
  return (
    <motion.div whileHover={{ y: -10, rotate: n % 2 ? 1 : -1 }}>
      <Paper elevation={0} sx={{ ...glass, p: 2.5, display: "flex", flexDirection: "column", gap: 2, height: "100%" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, color: "#ff8fb8" }}>
          <Box sx={{ display: "flex", animation: `${girar} 4s linear infinite` }}><Disc3 size={30} /></Box>
          <Typography sx={{ fontFamily: script, fontSize: "1.7rem" }}>Canción {n}</Typography>
        </Box>
        {c.id ? (
          <Box component="iframe" title={`Canción ${n}`} loading="lazy" src={`https://open.spotify.com/embed/track/${c.id}?utm_source=generator&theme=0`} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" sx={{ border: 0, width: "100%", height: 152, borderRadius: "14px" }} />
        ) : (
          <Box sx={{ height: 152, borderRadius: "14px", border: "2px dashed rgba(255,255,255,.3)", display: "grid", placeItems: "center", color: "rgba(255,255,255,.6)", px: 2, fontSize: ".9rem" }}>
            Pega aquí el ID de Spotify en CONFIG.canciones
          </Box>
        )}
        <Typography sx={{ fontStyle: "italic", fontWeight: 300, color: "#ffd1e3" }}>“{c.nota}”</Typography>
      </Paper>
    </motion.div>
  );
}

function Explosion() {
  const petalos = useMemo(() => Array.from({ length: 48 }, () => ({ x: Math.random() * 100, s: 14 + Math.random() * 20, d: 6 + Math.random() * 5, l: Math.random() * 3.5, c: ["#ff4d8d", "#ff85b3", "#ffc1d8", "#e63e7b"][Math.floor(Math.random() * 4)] })), []);
  const rayos = useMemo(() => Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * Math.PI * 2, r = 160 + Math.random() * 220; return { x: Math.cos(a) * r, y: Math.sin(a) * r, s: 16 + Math.random() * 22 }; }), []);
  return (
    <Box aria-hidden sx={{ position: "fixed", inset: 0, zIndex: 50, pointerEvents: "none", overflow: "hidden" }}>
      {[0, 0.25, 0.5].map((d) => (
        <motion.div key={d} initial={{ scale: 0, opacity: 0.7 }} animate={{ scale: 9, opacity: 0 }} transition={{ duration: 1.8, delay: d, ease: "easeOut" }}
          style={{ position: "absolute", top: "50%", left: "50%", width: 100, height: 100, marginLeft: -50, marginTop: -50, borderRadius: "50%", border: "3px solid #ff8fb8", boxShadow: "0 0 40px #ff4d8d" }} />
      ))}
      {rayos.map((r, i) => (
        <motion.div key={i} initial={{ x: 0, y: 0, scale: 0, opacity: 1 }} animate={{ x: r.x, y: r.y, scale: 1, opacity: 0 }} transition={{ duration: 1.6, ease: "easeOut" }}
          style={{ position: "absolute", top: "50%", left: "50%", color: "#ff6fa5" }}>
          <Heart fill="currentColor" size={r.s} />
        </motion.div>
      ))}
      {petalos.map((p, i) => (
        <Box key={i} sx={{ position: "absolute", top: 0, left: `${p.x}%`, width: p.s, height: p.s * 1.3, opacity: 0.9, transform: "translateY(-10vh)", borderRadius: "150% 0 150% 0", background: `linear-gradient(135deg,${p.c},#ffd1e3)`, animation: `${caer} ${p.d}s ${p.l}s ease-in forwards` }} />
      ))}
    </Box>
  );
}

function Certificado({ sellado, onSellar }) {
  return (
    <Paper elevation={0} sx={{ position: "relative", width: "100%", maxWidth: 420, p: 3, bgcolor: "#fff8ee", color: "#4a2c2a", border: "4px double #c9a24b", borderRadius: 2, transform: "rotate(1deg)", boxShadow: "0 30px 70px rgba(0,0,0,.5)" }}>
      <Typography variant="overline" sx={{ letterSpacing: 5, color: "#c9a24b", fontWeight: 600 }}>Certificado oficial</Typography>
      <Typography sx={{ fontFamily: script, fontSize: "2.4rem", color: "#d8336f", lineHeight: 1.2 }}>{CONFIG.nombre} & {CONFIG.firma}</Typography>
      <Typography sx={{ fontWeight: 300, mt: 1 }}>son novios oficialmente desde el <b>{fechaHoy}</b></Typography>
      <Box sx={{ height: 100, mt: 2, display: "grid", placeItems: "center" }}>
        {sellado ? (
          <motion.div initial={{ scale: 3.5, opacity: 0, rotate: -40 }} animate={{ scale: 1, opacity: 1, rotate: -10 }} transition={{ type: "spring", stiffness: 200, damping: 12 }}>
            <Sello size={80} />
          </motion.div>
        ) : (
          <Button onClick={onSellar} variant="contained" sx={{ borderRadius: 999, px: 3, textTransform: "none", background: "linear-gradient(135deg,#ff2d78,#ff6fa5)", boxShadow: "0 8px 24px #ff4d8d88" }}>
            Sellar con un beso 💋
          </Button>
        )}
      </Box>
      {sellado && <Typography sx={{ fontFamily: script, fontSize: "1.5rem", color: "#a07a6a" }}>¡Sellado para siempre! 💋</Typography>}
    </Paper>
  );
}

function Pregunta() {
  const [noCount, setNoCount] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [si, setSi] = useState(false);
  const [sellado, setSellado] = useState(false);
  const [ola, setOla] = useState(0);
  const huir = useCallback(() => {
    setNoCount((c) => c + 1);
    const r = Math.min(window.innerWidth, 420) / 2 - 40;
    setPos({ x: (Math.random() * 2 - 1) * r, y: (Math.random() * 2 - 1) * 150 });
  }, []);
  const escala = Math.min(1 + noCount * 0.18, 2.2);

  if (si) return (
    <>
      <Explosion key={ola} />
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: "100%" }}>
        <Box sx={{ color: "#ff4d8d", display: "flex", animation: `${latido} 1.3s infinite`, filter: "drop-shadow(0 0 30px #ff4d8d)" }}><Heart fill="currentColor" size={100} /></Box>
        <Typography sx={{ ...titulo, fontSize: { xs: "2.8rem", sm: "4.2rem" } }}>{CONFIG.respuestaSi}</Typography>
        <Typography sx={{ maxWidth: 480, fontSize: "1.15rem", fontWeight: 300, lineHeight: 1.7 }}>{CONFIG.textoFinal}</Typography>
        <Certificado sellado={sellado} onSellar={() => { setSellado(true); setOla(2); }} />
      </motion.div>
    </>
  );

  return (
    <>
      <Sparkles size={34} color="#ffd166" />
      <Typography sx={{ ...titulo, fontSize: { xs: "2.8rem", sm: "4.5rem" } }}>{CONFIG.pregunta}</Typography>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 4, mt: 4, minHeight: 160 }}>
        <Button component={motion.button} variant="contained" onClick={() => { setSi(true); setOla(1); }} animate={{ scale: escala }} whileHover={{ scale: escala * 1.06 }} whileTap={{ scale: escala * 0.96 }}
          sx={{ borderRadius: 999, px: 5, py: 1.7, fontSize: "1.2rem", textTransform: "none", background: "linear-gradient(135deg,#ff2d78,#ff6fa5)", boxShadow: "0 10px 35px #ff4d8d99" }}>
          Sí 💖
        </Button>
        <Button component={motion.button} variant="outlined" onMouseEnter={huir} onTouchStart={huir} onClick={huir} animate={{ x: pos.x, y: pos.y }} transition={{ type: "spring", stiffness: 300, damping: 18 }}
          sx={{ borderRadius: 999, px: 3.5, py: 1.4, textTransform: "none", whiteSpace: "nowrap", color: "#fff", borderColor: "rgba(255,255,255,.3)", bgcolor: "rgba(255,255,255,.1)" }}>
          {NO_FRASES[Math.min(noCount, NO_FRASES.length - 1)]}
        </Button>
      </Box>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles styles={{ html: { scrollBehavior: "smooth" }, body: { overflowX: "hidden" } }} />
      <Fondo />

      {/* HERO */}
      <Seccion>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}>
          <Box sx={{ color: "#ff4d8d", display: "flex", animation: `${latido} 1.6s infinite`, filter: "drop-shadow(0 0 25px #ff4d8d)" }}><Heart fill="currentColor" size={64} /></Box>
        </motion.div>
        <Typography variant="overline" sx={{ letterSpacing: 8, color: "#ff9fc4" }}>Para ti</Typography>
        <Typography component="h1" sx={{ ...titulo, fontSize: { xs: "4rem", sm: "7rem" } }}>{CONFIG.nombre}</Typography>
        <Escribir texto={CONFIG.titulo} />
        <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} style={{ position: "absolute", bottom: 32, color: "#ff9fc4" }}>
          <ChevronDown size={36} />
        </motion.div>
      </Seccion>

      {/* CARTA */}
      <Seccion>
        <Reveal>
          <Box sx={{ color: "#ff8fb8", display: "flex", mb: 1 }}><MailOpen size={40} /></Box>
          <Typography sx={{ ...titulo, fontSize: { xs: "2.6rem", sm: "3.8rem" }, mb: 5 }}>Una carta para ti</Typography>
          <Carta />
        </Reveal>
      </Seccion>

      {/* CANCIONES */}
      <Seccion>
        <Reveal>
          <Typography sx={{ ...titulo, fontSize: { xs: "2.6rem", sm: "3.8rem" } }}>Nuestra banda sonora</Typography>
          <Typography sx={{ color: "#ffd1e3", fontWeight: 300, mt: 1, mb: 5 }}>Tres canciones que me recuerdan a ti 🎧</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3,1fr)" }, gap: 3, width: "100%", maxWidth: 1100 }}>
            {CONFIG.canciones.map((c, i) => <Cancion key={i} c={c} n={i + 1} />)}
          </Box>
        </Reveal>
      </Seccion>

      {/* PREGUNTA */}
      <Seccion>
        <Pregunta />
      </Seccion>
    </ThemeProvider>
  );
}
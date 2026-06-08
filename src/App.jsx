import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  CssBaseline,
  Paper,
  CircularProgress,
  ToggleButton,
  ToggleButtonGroup,
  IconButton,
  Tooltip,
  Snackbar,
} from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import TuneIcon from "@mui/icons-material/Tune";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import "./App.css";

const toneOptions = [
  { value: "", label: "Auto" },
  { value: "formal", label: "Formal" },
  { value: "polite", label: "Polite" },
  { value: "friendly", label: "Friendly" },
  { value: "casual", label: "Casual" },
];

const API_URL = import.meta.env.PROD
  ? "/api/email/generate"
  : "https://email-reply-backend-1.onrender.com/api/email/generate";

function App() {
  const [content, setContent] = useState("");
  const [tone, setTone] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mode, setMode] = useState("dark");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setReply("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, tone }),
      });

      if (!response.ok) throw new Error("Server error: " + response.status);
      const data = await response.text();
      setReply(data);
    } catch (err) {
      setReply("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleToneChange = (_event, nextTone) => {
    if (nextTone !== null) {
      setTone(nextTone);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(reply);
    setCopied(true);
  };

  const renderReplyText = () => {
    if (reply.startsWith("Error:")) {
      return reply;
    }

    return reply.split(/(\s+)/).map((part, index) => {
      if (!part.trim()) {
        return part;
      }

      return (
        <span
          className="reply-word"
          key={`${part}-${index}`}
          style={{ "--word-index": index }}
        >
          {part}
        </span>
      );
    });
  };

  return (
    <>
      <CssBaseline />
      <Box
        className={`app-shell mode-${mode}`}
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: { xs: 2, md: 4 },
          py: { xs: 3, md: 5 },
        }}
      >
        <Container maxWidth="lg" className="app-container">
          <Tooltip title={`Switch to ${mode === "dark" ? "bright" : "dark"} mode`}>
            <IconButton
              className="mode-toggle"
              onClick={() => setMode((currentMode) => (currentMode === "dark" ? "bright" : "dark"))}
              aria-label={`Switch to ${mode === "dark" ? "bright" : "dark"} mode`}
            >
              {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>

          <Box className="intro-panel">
            <Box className="eyebrow">
              <MailOutlineIcon fontSize="small" />
              Smart email replies
            </Box>
            <Typography
              component="h1"
              sx={{
                color: "var(--hero-title)",
                fontSize: { xs: "2.35rem", md: "4rem" },
                fontWeight: 800,
                lineHeight: 1,
                mb: 2,
              }}
            >
              Draft replies with calm, polished energy.
            </Typography>
            <Typography
              sx={{
                color: "var(--hero-copy)",
                fontSize: { xs: "1rem", md: "1.12rem" },
                maxWidth: 530,
              }}
            >
              Crisp language, confident tone, and a cleaner inbox rhythm.
            </Typography>
            <Box className="signal-row">
              <Box>
                <strong>{content.length}</strong>
                <span>characters</span>
              </Box>
              <Box>
                <strong>{tone ? toneOptions.find((item) => item.value === tone)?.label : "Auto"}</strong>
                <span>tone</span>
              </Box>
              <Box>
                <strong>{reply ? "Ready" : "Compose"}</strong>
                <span>status</span>
              </Box>
            </Box>
          </Box>

          <Paper
            elevation={0}
            className="glass-card"
            sx={{
              p: { xs: 2.5, sm: 4 },
              borderRadius: "8px",
            }}
          >
            <Box className="card-header">
              <Box>
                <Typography
                  component="p"
                  sx={{
                    color: "var(--card-kicker)",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                  }}
                >
                  Reply composer
                </Typography>
                <Typography
                  component="h2"
                  sx={{
                    color: "var(--card-title)",
                    fontSize: { xs: "1.65rem", sm: "2.05rem" },
                    fontWeight: 800,
                    lineHeight: 1.1,
                  }}
                >
                  Shape the perfect response
                </Typography>
              </Box>
              <Box className="header-icon">
                <AutoAwesomeIcon />
              </Box>
            </Box>

            <form onSubmit={handleSubmit}>
              <Box className="field-label">
                <MailOutlineIcon fontSize="small" />
                Original email
              </Box>
              <TextField
                placeholder="Original email content"
                multiline
                fullWidth
                rows={6}
                variant="outlined"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                className="ios-field"
                sx={{ mb: 2.5 }}
              />

              <Box className="field-label">
                <TuneIcon fontSize="small" />
                Tone
              </Box>
              <ToggleButtonGroup
                exclusive
                fullWidth
                value={tone}
                onChange={handleToneChange}
                className="tone-control"
                aria-label="Reply tone"
              >
                {toneOptions.map((option) => (
                  <ToggleButton key={option.value || "auto"} value={option.value}>
                    {option.label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading}
                startIcon={!loading && <AutoAwesomeIcon />}
                className="generate-button"
                sx={{
                  mt: 3,
                  py: 1.55,
                  borderRadius: "18px",
                  fontSize: "1rem",
                  fontWeight: 600,
                }}
              >
                {loading ? (
                  <Box className="loading-copy">
                    <CircularProgress size={21} color="inherit" />
                    <span>Writing reply</span>
                    <span className="fire-loader" aria-hidden="true" />
                  </Box>
                ) : (
                  "Generate reply"
                )}
              </Button>
            </form>

            {reply && (
              <Box
                className={reply.startsWith("Error:") ? "reply-card error" : "reply-card"}
              >
                <Box className="reply-header">
                  <Typography sx={{ fontWeight: 800, color: "var(--card-title)" }}>
                    Generated reply
                  </Typography>
                  {!reply.startsWith("Error:") && (
                    <Tooltip title="Copy reply">
                      <IconButton
                        size="small"
                        onClick={handleCopy}
                        aria-label="Copy generated reply"
                      >
                        <ContentCopyIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                </Box>
                <Typography
                  variant="body1"
                  sx={{
                    whiteSpace: "pre-wrap",
                    lineHeight: 1.6,
                    color: reply.startsWith("Error:") ? "var(--error-text)" : "var(--reply-text)",
                  }}
                  className={reply.startsWith("Error:") ? "reply-body" : "reply-body fire-reveal"}
                >
                  {renderReplyText()}
                </Typography>
              </Box>
            )}
          </Paper>
        </Container>
      </Box>
      <Snackbar
        open={copied}
        autoHideDuration={1800}
        onClose={() => setCopied(false)}
        message="Reply copied"
      />
    </>
  );
}

export default App;

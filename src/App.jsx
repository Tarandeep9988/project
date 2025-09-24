import React, { useState, useEffect, useRef } from 'react';
import { createTheme, ThemeProvider, CssBaseline, Container, Box, Typography, AppBar, Toolbar, Card, CardContent, Grid, Button, Radio, RadioGroup, FormControlLabel, FormControl, Paper, Avatar, List, ListItem, ListItemAvatar, ListItemText, CircularProgress, LinearProgress, IconButton, ListItemButton, Accordion, AccordionSummary, AccordionDetails, CardActionArea } from '@mui/material';
import { School, Leaderboard, ArrowForward, CheckCircle, Cancel, EmojiEvents, Logout, SupervisorAccount, ArrowBack, ExpandMore, SportsEsports, ArrowUpward, ArrowDownward, ArrowBackIos, ArrowForwardIos } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

// --- SVG Icons for Animated Steps ---
const DropIcon = () => (
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C12 2 4 10 4 15C4 19.9706 7.58172 22 12 22C16.4183 22 20 19.9706 20 15C20 10 12 2 12 2Z" stroke="#FF5722" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <motion.path
            d="M12 6V14"
            stroke="#FF5722" strokeWidth="1.5" strokeLinecap="round"
            initial={{ y1: -5, y2: 3 }}
            animate={{ y1: 2, y2: 10 }}
            transition={{ duration: 1, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />
    </svg>
);

const CoverIcon = () => (
     <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 8.5H22" stroke="#FF5722" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 8.5V22" stroke="#FF5722" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20 8.5V22" stroke="#FF5722" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        <motion.g
             animate={{ x: [-2, 2, -2] }}
             transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror" }}
        >
            <path d="M11 2C11 3.10457 10.1046 4 9 4C7.89543 4 7 3.10457 7 2C7 0.89543 7.89543 0 9 0C10.1046 0 11 0.89543 11 2Z" stroke="#FF5722" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 11H8C7.44772 11 7 10.5523 7 10V6L9 4.5L11 6V10C11 10.5523 10.5523 11 10 11H9" stroke="#FF5722" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
        </motion.g>
    </svg>
);

const HoldOnIcon = () => (
     <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <motion.path
            d="M4 22V8.5"
            stroke="#FF5722" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"
            animate={{ skewX: [-2, 2, -2] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror" }}
        />
        <path d="M13.26 15.54C13.26 15.54 12.06 16.02 11.16 16.92C10.26 17.82 10.02 18.78 10.02 18.78C10.02 18.78 9.9 20.22 11.16 21.48C12.42 22.74 13.86 22.62 13.86 22.62C13.86 22.62 14.82 22.38 15.72 21.48C16.62 20.58 17.1 19.38 17.1 19.38" stroke="#FF5722" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.02 19.53C8.51 21.04 9.62 22.18 11.16 22.74" stroke="#FF5722" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12.45 13.16C12.45 13.16 11.49 13.51 10.74 14.26C10.00 15.01 9.76 15.82 9.76 15.82" stroke="#FF5722" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


// --- MOCK DATABASE ---
const mockData = {
  studentUser: {
    name: "Priya Sharma",
    class: "10th Grade",
    school: "Kendriya Vidyalaya, Delhi",
    avatar: "P",
    score: 950,
  },
  teacherUser: {
      name: "Mr. Anand",
      avatar: "A",
  },
  classData: [
      { 
        id: 1, name: "Arjun Verma", avatar: "A", moduleCompleted: true, 
        quizResult: {
            score: 3, total: 3,
            answers: [
                { question: "What is the primary action recommended during an earthquake?", selected: "Drop, Cover, and Hold On", correct: "Drop, Cover, and Hold On", isCorrect: true },
                { question: "If you are outdoors during an earthquake, what should you do?", selected: "Stay in the open, away from buildings and utility wires", correct: "Stay in the open, away from buildings and utility wires", isCorrect: true },
                { question: "After the shaking stops, what is a crucial safety measure?", selected: "Check for gas leaks, and if you smell gas, open a window and leave quickly", correct: "Check for gas leaks, and if you smell gas, open a window and leave quickly", isCorrect: true },
            ]
        } 
      },
      { 
        id: 2, name: "Priya Sharma", avatar: "P", moduleCompleted: true, 
        quizResult: {
            score: 2, total: 3,
            answers: [
                { question: "What is the primary action recommended during an earthquake?", selected: "Drop, Cover, and Hold On", correct: "Drop, Cover, and Hold On", isCorrect: true },
                { question: "If you are outdoors during an earthquake, what should you do?", selected: "Run inside the nearest building", correct: "Stay in the open, away from buildings and utility wires", isCorrect: false },
                { question: "After the shaking stops, what is a crucial safety measure?", selected: "Check for gas leaks, and if you smell gas, open a window and leave quickly", correct: "Check for gas leaks, and if you smell gas, open a window and leave quickly", isCorrect: true },
            ]
        } 
      },
      { id: 3, name: "Rohan Mehta", avatar: "R", moduleCompleted: false, quizResult: null },
      { 
        id: 4, name: "Sneha Gupta", avatar: "S", moduleCompleted: true, 
        quizResult: {
            score: 1, total: 3,
            answers: [
                { question: "What is the primary action recommended during an earthquake?", selected: "Run outside immediately", correct: "Drop, Cover, and Hold On", isCorrect: false },
                { question: "If you are outdoors during an earthquake, what should you do?", selected: "Stand under a tree", correct: "Stay in the open, away from buildings and utility wires", isCorrect: false },
                { question: "After the shaking stops, what is a crucial safety measure?", selected: "Check for gas leaks, and if you smell gas, open a window and leave quickly", correct: "Check for gas leaks, and if you smell gas, open a window and leave quickly", isCorrect: true },
            ]
        } 
      },
      { id: 5, name: "Vikram Singh", avatar: "V", moduleCompleted: false, quizResult: null },
  ],
  modules: [
    {
      id: 1,
      title: "Earthquake Safety",
      icon: "🌋",
      description: "Master the 'Drop, Cover, and Hold On' technique and other life-saving actions.",
      color: "#FF5722",
      videoUrl: "https://www.youtube.com/embed/GsdquS_f1_A",
      content: [
        { title: "DROP", text: "Drop down onto your hands and knees to prevent being knocked over.", icon: DropIcon },
        { title: "COVER", text: "Cover your head and neck under a sturdy table or desk.", icon: CoverIcon },
        { title: "HOLD ON", text: "Hold on to your shelter until the shaking stops.", icon: HoldOnIcon }
      ],
      type: 'module'
    },
    { id: 4, title: "Earthquake Drill Game", icon: <SportsEsports />, description: "Test your reactions in a gamified simulation.", color: "#9C27B0", locked: false, type: 'simulation' },
    { id: 2, title: "Fire Evacuation", icon: "🔥", description: "Learn the fastest and safest way to exit during a fire emergency.", color: "#E91E63", locked: true, type: 'module' },
    // { id: 3, title: "First Aid Basics", icon: "🩹", description: "Acquire essential life-saving skills for common injuries and emergencies.", color: "#00BCD4", locked: true, type: 'module' },
  ],
  quiz: {
    title: "Earthquake Safety Quiz",
    questions: [
      {
        question: "What is the primary action recommended during an earthquake?",
        options: ["Run outside immediately", "Drop, Cover, and Hold On", "Stand in a doorway", "Call emergency services"],
        answer: "Drop, Cover, and Hold On",
      },
      {
        question: "If you are outdoors during an earthquake, what should you do?",
        options: ["Stay in the open, away from buildings and utility wires", "Run inside the nearest building", "Stand under a tree", "Get into your car"],
        answer: "Stay in the open, away from buildings and utility wires",
      },
      {
        question: "After the shaking stops, what is a crucial safety measure?",
        options: ["Use elevators to evacuate", "Check for gas leaks, and if you smell gas, open a window and leave quickly", "Immediately light candles for light", "Call friends to chat"],
        answer: "Check for gas leaks, and if you smell gas, open a window and leave quickly",
      },
    ],
  },
  leaderboard: [
    { name: "Arjun Verma", score: 980, avatar: "A" },
    { name: "Priya Sharma", score: 950, avatar: "P" },
    { name: "Rohan Mehta", score: 920, avatar: "R" },
    { name: "Sneha Gupta", score: 880, avatar: "S" },
    { name: "Vikram Singh", score: 850, avatar: "V" },
  ],
};

// --- THEME & STYLING ---
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#00A9FF' },
    secondary: { main: '#FF5722' },
    background: {
      default: '#121212',
      paper: '#1E1E1E',
    },
    success: { main: '#4CAF50' },
    error: { main: '#F44336' },
  },
  typography: {
    fontFamily: '"Poppins", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          textTransform: 'none',
          fontWeight: 600,
          transition: 'all 0.3s ease',
        },
        contained: {
            background: 'linear-gradient(45deg, #00A9FF 30%, #00E5FF 90%)',
            '&:hover': {
                boxShadow: '0 3px 5px 2px rgba(0, 169, 255, .3)',
            }
        }
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
          transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-8px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '16px',
        }
      }
    }
  },
});

// --- ANIMATION VARIANTS ---
const pageVariants = {
  initial: { opacity: 0, scale: 0.98 },
  in: { opacity: 1, scale: 1 },
  out: { opacity: 0, scale: 1.02 },
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.5
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};


// --- UI COMPONENTS ---

const LoginPage = ({ onLogin }) => (
  <Box sx={{
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      overflow: 'hidden',
      '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url(https://www.transparenttextures.com/patterns/cubes.png)`,
          backgroundSize: 'cover',
          opacity: 0.05,
          zIndex: 1,
      },
      '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at center, rgba(18, 18, 18, 0.5) 0%, #121212 70%)',
          zIndex: 2,
      },
  }}>
    <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 3 }}>
        <motion.div
          style={{ textAlign: 'center' }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Typography variant="h1" gutterBottom sx={{
              background: 'linear-gradient(90deg, #00A9FF, #FF5722)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 800,
              fontSize: { xs: '3.5rem', sm: '5rem', md: '6rem' }
            }}>
              DisasterReady
            </Typography>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Typography variant="h5" component="h2" color="text.secondary" sx={{ mb: 6, fontSize: { xs: '1.2rem', sm: '1.5rem' } }}>
              Preparedness through Education.
            </Typography>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Grid container spacing={2} justifyContent="center">
                <Grid item>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button variant="contained" size="large" onClick={() => onLogin('student')} endIcon={<ArrowForward />}>
                        Login as Student
                      </Button>
                    </motion.div>
                </Grid>
                <Grid item>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button variant="outlined" size="large" onClick={() => onLogin('teacher')} endIcon={<SupervisorAccount />}>
                        Login as Teacher
                      </Button>
                    </motion.div>
                </Grid>
            </Grid>
          </motion.div>
        </motion.div>
    </Container>
  </Box>
);

const DashboardPage = ({ user, modules, onSelectModule }) => (
  <motion.div variants={containerVariants} initial="hidden" animate="visible">
    <Typography variant="h4" component="h1" sx={{ fontSize: { xs: '1.8rem', md: '2.125rem' } }} gutterBottom>Welcome, {user.name}!</Typography>
    <Typography variant="h6" color="text.secondary" gutterBottom>Your Learning Modules</Typography>
    <Grid container spacing={4} sx={{ mt: 2 }}>
      {modules.map((module) => (
        <Grid item xs={12} md={4} key={module.id}>
          <motion.div variants={itemVariants} style={{ height: '100%' }}>
            <Card
              onClick={() => !module.locked && onSelectModule(module)}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                border: 2,
                borderColor: 'transparent',
                cursor: module.locked ? 'not-allowed' : 'pointer',
                filter: module.locked ? 'grayscale(80%)' : 'none',
                '&:hover': {
                  borderColor: module.locked ? 'transparent' : module.color,
                  boxShadow: `0 10px 20px rgba(0,0,0,0.4), 0 0 15px ${module.locked ? 'rgba(0,0,0,0.2)' : module.color}`,
                },
              }}
            >
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', p: 4, flexGrow: 1 }}>
                <Typography variant="h2" sx={{ mb: 2 }}>{module.icon}</Typography>
                <Typography variant="h5" component="div" gutterBottom>{module.title}</Typography>
                <Typography color="text.secondary" sx={{ flexGrow: 1 }}>{module.description}</Typography>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      ))}
    </Grid>
  </motion.div>
);

const AnimatedStepCard = ({ icon: Icon, title, text, color }) => (
    <Card sx={{ p: 2, height: '100%', textAlign: 'center', backgroundColor: 'rgba(0,0,0,0.2)' }}>
        <Box sx={{mb: 2}}>
             <Icon />
        </Box>
        <Typography variant="h6" color={color} gutterBottom>{title}</Typography>
        <Typography>{text}</Typography>
    </Card>
);

const ModulePage = ({ module, onStartQuiz }) => (
  <motion.div variants={containerVariants} initial="hidden" animate="visible">
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
      <Typography variant="h1" sx={{ mr: 2, fontSize: { xs: '3rem', md: '4rem' } }}>{module.icon}</Typography>
      <Typography variant="h4" component="h1" sx={{ fontSize: { xs: '1.8rem', md: '2.125rem' } }}>{module.title}</Typography>
    </Box>
    
    <motion.div variants={itemVariants}>
      <Paper sx={{ mb: 4, overflow: 'hidden' }}>
        <Box sx={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
          <iframe
            src={module.videoUrl}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          ></iframe>
        </Box>
      </Paper>
    </motion.div>

    <motion.div variants={itemVariants}>
      <Typography variant="h5" gutterBottom>Key Safety Steps</Typography>
    </motion.div>
    
    <Grid container spacing={3}>
      {module.content.map((step, index) => (
        <Grid item xs={12} md={4} key={index}>
          <motion.div variants={itemVariants} style={{height: '100%'}}>
            <AnimatedStepCard
                icon={step.icon}
                title={step.title}
                text={step.text}
                color={module.color}
            />
          </motion.div>
        </Grid>
      ))}
    </Grid>

    <motion.div variants={itemVariants} style={{ textAlign: 'center', marginTop: '40px' }}>
      <Button variant="contained" color="secondary" size="large" onClick={onStartQuiz}>
        Test Your Knowledge
      </Button>
    </motion.div>
  </motion.div>
);

const QuizPage = ({ quiz, onQuizComplete }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState('');
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [feedback, setFeedback] = useState(null); // 'correct' or 'incorrect'

  const handleSelect = (event) => {
    if (!feedback) {
      setSelected(event.target.value);
    }
  };

  const handleNext = () => {
    const isCorrect = selected === quiz.questions[currentQ].answer;
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    if (isCorrect) setScore(score + 1);

    setTimeout(() => {
      setFeedback(null);
      setSelected('');
      const nextQ = currentQ + 1;
      if (nextQ < quiz.questions.length) {
        setCurrentQ(nextQ);
      } else {
        setShowScore(true);
        onQuizComplete(score + (isCorrect ? 1 : 0), quiz.questions.length);
      }
    }, 1500);
  };

  if (showScore) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ type: 'spring', stiffness: 100, damping: 10 }}
        >
          <EmojiEvents sx={{ fontSize: 120, color: 'secondary.main' }} />
        </motion.div>
        <Typography variant="h3" sx={{ mt: 3 }}>Quiz Complete!</Typography>
        <Typography variant="h4" color="text.secondary" sx={{ mt: 1 }}>
          Your Score: {score} / {quiz.questions.length}
        </Typography>
      </Box>
    );
  }

  const progress = ((currentQ + 1) / quiz.questions.length) * 100;

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, mt: 4 }}>
      <Typography variant="h4" gutterBottom>{quiz.title}</Typography>
      <Box sx={{ mb: 4 }}>
        <Typography sx={{mb: 1}}>Question {currentQ + 1} of {quiz.questions.length}</Typography>
        <LinearProgress variant="determinate" value={progress} />
      </Box>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <Typography variant="h5" sx={{ mb: 3 }}>{quiz.questions[currentQ].question}</Typography>
          <FormControl component="fieldset" sx={{ width: '100%' }}>
            <RadioGroup value={selected} onChange={handleSelect}>
              {quiz.questions[currentQ].options.map((option, index) => {
                let color = 'inherit';
                if (feedback) {
                  if (option === quiz.questions[currentQ].answer) color = 'success.main';
                  else if (option === selected) color = 'error.main';
                }
                return (
                  <Paper
                    key={index}
                    variant="outlined"
                    sx={{
                      p: 1.5,
                      mb: 1.5,
                      borderRadius: '12px',
                      cursor: 'pointer',
                      borderColor: feedback ? color : (selected === option ? 'primary.main' : 'grey.700'),
                      transition: 'border-color 0.3s',
                    }}
                  >
                    <FormControlLabel
                      value={option}
                      control={<Radio sx={{color}} />}
                      label={<Typography sx={{color}}>{option}</Typography>}
                      sx={{width: '100%', m: 0}}
                    />
                  </Paper>
                );
              })}
            </RadioGroup>
          </FormControl>
        </motion.div>
      </AnimatePresence>
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
        <Button variant="contained" onClick={handleNext} disabled={!selected || feedback}>
          {feedback ? (feedback === 'correct' ? <CheckCircle /> : <Cancel />) : 'Submit'}
        </Button>
      </Box>
    </Paper>
  );
};

const RankIcon = ({ rank }) => {
    const ranks = {
        0: { icon: <EmojiEvents />, color: '#FFD700' }, // Gold
        1: { icon: <EmojiEvents />, color: '#C0C0C0' }, // Silver
        2: { icon: <EmojiEvents />, color: '#CD7F32' }, // Bronze
    };
    if (rank in ranks) {
        return <Box sx={{color: ranks[rank].color, mr: 1}}>{ranks[rank].icon}</Box>
    }
    return <Typography variant="h6" sx={{ mr: 2 }}>{rank + 1}</Typography>;
};

const LeaderboardPage = ({ leaderboard, currentUser }) => (
  <motion.div variants={containerVariants} initial="hidden" animate="visible">
    <Typography variant="h4" component="h1" sx={{ fontSize: { xs: '1.8rem', md: '2.125rem' } }} gutterBottom>Leaderboard</Typography>
    <Paper>
      <List>
        {leaderboard.map((user, index) => (
          <motion.div variants={itemVariants} key={index}>
            <ListItem sx={{
              backgroundColor: user.name === currentUser.name ? 'rgba(0, 169, 255, 0.1)' : 'transparent',
              boxShadow: user.name === currentUser.name ? 'inset 0 0 15px rgba(0, 169, 255, 0.3)' : 'none',
              borderLeft: user.name === currentUser.name ? '4px solid #00A9FF' : '4px solid transparent',
              py: 2
            }}>
              <ListItemAvatar>
                <RankIcon rank={index} />
              </ListItemAvatar>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: user.name === currentUser.name ? 'primary.main' : 'secondary.main' }}>
                  {user.avatar}
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={user.name} primaryTypographyProps={{ fontWeight: 600 }} />
              <Typography variant="h6">{user.score} pts</Typography>
            </ListItem>
          </motion.div>
        ))}
      </List>
    </Paper>
  </motion.div>
);

// --- GAME SIMULATION COMPONENT ---
const EarthquakeGamePage = ({ module, onBack }) => {
    const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'safe', 'fail'
    const [timeLeft, setTimeLeft] = useState(10);
    const [playerPos, setPlayerPos] = useState({ x: 2, y: 5 });
    const gameAreaRef = useRef(null);

    const gameArea = { width: 10, height: 10 };
    const safeZone = { x1: 4, y1: 1, x2: 6, y2: 3 }; // Under the desk
    const dangerZone = { x1: 0, y1: 0, x2: 0, y2: 9 }; // Near the window
    const step = 1;

    useEffect(() => {
        if (gameState !== 'playing') return;

        if (timeLeft <= 0) {
            setGameState('fail');
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [gameState, timeLeft]);

    const startGame = () => {
        setGameState('playing');
        setTimeLeft(10);
        setPlayerPos({ x: 2, y: 5 });
    };
    
    const movePlayer = (dx, dy) => {
        if(gameState !== 'playing') return;
        const newX = playerPos.x + dx;
        const newY = playerPos.y + dy;
        if (newX >= 0 && newX < gameArea.width && newY >= 0 && newY < gameArea.height) {
            setPlayerPos({x: newX, y: newY});
        }
    };

    const takeCover = () => {
        if (playerPos.x >= safeZone.x1 && playerPos.x <= safeZone.x2 && playerPos.y >= safeZone.y1 && playerPos.y <= safeZone.y2) {
            setGameState('safe');
        }
    };
    
    const isPlayerInSafeZone = playerPos.x >= safeZone.x1 && playerPos.x <= safeZone.x2 && playerPos.y >= safeZone.y1 && playerPos.y <= safeZone.y2;

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <Button startIcon={<ArrowBack />} onClick={onBack} sx={{ mb: 2 }}>Back to Dashboard</Button>
            <Typography variant="h4" gutterBottom>{module.title}</Typography>

            <Paper sx={{ p: {xs: 2, md: 4}, display: 'flex', flexDirection: {xs: 'column', md: 'row'}, gap: 4 }}>
                <Box flexGrow={1}>
                    <motion.div animate={gameState === 'playing' ? { x: [-2, 2, -2, 2, 0], y: [1, -1, 1, -1, 0] } : {}} transition={gameState === 'playing' ? { duration: 0.5, repeat: Infinity } : {}}>
                        <Box
                          ref={gameAreaRef}
                          sx={{
                            position: 'relative',
                            width: '100%',
                            aspectRatio: '1 / 1',
                            backgroundColor: '#34495e',
                            border: '2px solid #ecf0f1',
                            overflow: 'hidden',
                          }}
                        >
                            {/* Window (Danger Zone) */}
                            <Box sx={{ position: 'absolute', left: 0, top: 0, width: '10%', height: '100%', backgroundColor: '#3498db', opacity: 0.5 }} />
                            {/* Desk (Safe Zone) */}
                            <Box sx={{ position: 'absolute', left: `${safeZone.x1 * 10}%`, top: `${safeZone.y1 * 10}%`, width: `${(safeZone.x2 - safeZone.x1) * 10}%`, height: `${(safeZone.y2 - safeZone.y1) * 10}%`, backgroundColor: '#8e44ad', border: '2px solid #9b59b6' }} />
                            {/* Player */}
                            <Avatar sx={{ position: 'absolute', left: `${playerPos.x * 10}%`, top: `${playerPos.y * 10}%`, width: '10%', height: '10%', backgroundColor: 'secondary.main', transition: 'left 0.2s, top 0.2s' }}>
                                {mockData.studentUser.avatar}
                            </Avatar>
                        </Box>
                    </motion.div>
                </Box>

                <Box sx={{ width: {xs: '100%', md: '300px'}, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                    {gameState === 'start' && (
                        <Box textAlign="center">
                            <Typography variant="h6" gutterBottom>Objective:</Typography>
                            <Typography>When the shaking starts, move to the desk and take cover before the timer runs out!</Typography>
                            <Button variant="contained" onClick={startGame} sx={{ mt: 3 }} size="large">Start Drill</Button>
                        </Box>
                    )}
                    {gameState === 'playing' && (
                        <Box textAlign="center" width="100%">
                            <Typography variant="h4" color="error.main">{timeLeft}</Typography>
                            <Grid container spacing={1} justifyContent="center" sx={{my: 2}}>
                                <Grid item xs={4} />
                                <Grid item xs={4}><IconButton onClick={() => movePlayer(0, -1)}><ArrowUpward /></IconButton></Grid>
                                <Grid item xs={4} />
                                <Grid item xs={4}><IconButton onClick={() => movePlayer(-1, 0)}><ArrowBackIos /></IconButton></Grid>
                                <Grid item xs={4} />
                                <Grid item xs={4}><IconButton onClick={() => movePlayer(1, 0)}><ArrowForwardIos /></IconButton></Grid>
                                <Grid item xs={4} />
                                <Grid item xs={4}><IconButton onClick={() => movePlayer(0, 1)}><ArrowDownward /></IconButton></Grid>
                                <Grid item xs={4} />
                            </Grid>
                            <Button variant="contained" color="success" onClick={takeCover} disabled={!isPlayerInSafeZone} fullWidth>Take Cover</Button>
                        </Box>
                    )}
                     {(gameState === 'safe' || gameState === 'fail') && (
                        <Box textAlign="center">
                             <Typography variant="h4" color={gameState === 'safe' ? 'success.main' : 'error.main'}>
                                 {gameState === 'safe' ? 'You are Safe!' : 'Out of Time!'}
                             </Typography>
                             <Typography>{gameState === 'safe' ? 'Great job! You found cover quickly.' : 'The timer ran out. React faster next time!'}</Typography>
                             <Button variant="contained" onClick={startGame} sx={{ mt: 3 }}>Play Again</Button>
                        </Box>
                     )}
                </Box>
            </Paper>
        </motion.div>
    );
};


// --- TEACHER COMPONENTS ---
const TeacherDashboardPage = ({ teacher, classData, onSelectStudent }) => {
    const completedStudents = classData.filter(s => s.moduleCompleted).length;
    const completionRate = completedStudents > 0 ? Math.round((completedStudents / classData.length) * 100) : 0;
    const averageScore = completedStudents > 0 ? (classData.reduce((acc, s) => acc + (s.quizResult?.score || 0), 0) / completedStudents) : 0;

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
            <Typography variant="h4" component="h1" gutterBottom>Welcome, {teacher.name}!</Typography>
            <Typography variant="h6" color="text.secondary" gutterBottom>Class Dashboard</Typography>
            <Grid container spacing={3} sx={{ my: 2 }}>
                <Grid item xs={12} md={6}>
                    <Card sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h2" color="primary.main">{completionRate}%</Typography>
                        <Typography variant="h6">Module Completion</Typography>
                    </Card>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Card sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="h2" color="secondary.main">{averageScore.toFixed(1)} / 3</Typography>
                        <Typography variant="h6">Average Quiz Score</Typography>
                    </Card>
                </Grid>
            </Grid>
            <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>Student Progress</Typography>
            <Paper>
                <List>
                    {classData.map(student => (
                        <ListItemButton key={student.id} onClick={() => onSelectStudent(student)}>
                            <ListItemAvatar><Avatar>{student.avatar}</Avatar></ListItemAvatar>
                            <ListItemText primary={student.name} />
                            {student.moduleCompleted ? <CheckCircle color="success" /> : <Cancel color="error" />}
                        </ListItemButton>
                    ))}
                </List>
            </Paper>
        </motion.div>
    );
};

const StudentReportPage = ({ student, onBack }) => (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">
        <Button startIcon={<ArrowBack />} onClick={onBack} sx={{ mb: 2 }}>Back to Dashboard</Button>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Avatar sx={{ width: 56, height: 56, mr: 2 }}>{student.avatar}</Avatar>
            <Box>
                <Typography variant="h4">{student.name}</Typography>
                <Typography variant="h6" color="text.secondary">
                    Quiz Score: {student.quizResult?.score || 0} / {student.quizResult?.total || 3}
                </Typography>
            </Box>
        </Box>
        
        {!student.quizResult ? (
            <Typography>This student has not yet completed the quiz.</Typography>
        ) : (
            student.quizResult.answers.map((ans, index) => (
                <Accordion key={index} defaultExpanded={!ans.isCorrect}>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography sx={{ flexShrink: 0, mr: 2 }}>
                            {ans.isCorrect ? <CheckCircle color="success" /> : <Cancel color="error" />}
                        </Typography>
                        <Typography>Question {index + 1}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography variant="h6" gutterBottom>{ans.question}</Typography>
                        <Typography><b>Correct Answer:</b> {ans.correct}</Typography>
                        <Typography color={ans.isCorrect ? 'inherit' : 'error.main'}>
                            <b>Their Answer:</b> {ans.selected}
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            ))
        )}
    </motion.div>
);


// --- MAIN APP COMPONENT ---
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null); // 'student' or 'teacher'
  const [page, setPage] = useState('dashboard');
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (type) => {
    setUserType(type);
    setIsAuthenticated(true);
    setPage(type === 'student' ? 'dashboard' : 'teacherDashboard');
  };
  
  const handleLogout = () => {
      setIsAuthenticated(false);
      setUserType(null);
  };

  const handleSelectModule = (module) => {
    setSelectedModule(module);
    if (module.type === 'simulation') {
        setPage('simulation');
    } else {
        setPage('module');
    }
  };

  const handleStartQuiz = () => {
    setPage('quiz');
  };
  
  const handleQuizComplete = (finalScore, totalQuestions) => {
    console.log(`Quiz finished. Score: ${finalScore}/${totalQuestions}`);
    setTimeout(() => {
      setPage('leaderboard');
    }, 4000);
  };
  
  const handleSelectStudent = (student) => {
      setSelectedStudent(student);
      setPage('studentReport');
  }
  
  const handleBackToDashboard = () => {
      setSelectedStudent(null);
      if (userType === 'teacher') {
          setPage('teacherDashboard');
      } else {
          setPage('dashboard');
      }
  }

  const renderStudentPage = () => {
    switch (page) {
      case 'dashboard':
        return <DashboardPage user={mockData.studentUser} modules={mockData.modules} onSelectModule={handleSelectModule} />;
      case 'module':
        return <ModulePage module={selectedModule} onStartQuiz={handleStartQuiz} />;
      case 'quiz':
        return <QuizPage quiz={mockData.quiz} onQuizComplete={handleQuizComplete} />;
      case 'leaderboard':
        return <LeaderboardPage leaderboard={mockData.leaderboard} currentUser={mockData.studentUser} />;
      case 'simulation':
        return <EarthquakeGamePage module={selectedModule} onBack={handleBackToDashboard} />;
      default:
        return <DashboardPage user={mockData.studentUser} modules={mockData.modules} onSelectModule={handleSelectModule} />;
    }
  };
  
  const renderTeacherPage = () => {
      switch (page) {
          case 'teacherDashboard':
              return <TeacherDashboardPage teacher={mockData.teacherUser} classData={mockData.classData} onSelectStudent={handleSelectStudent} />
          case 'studentReport':
              return <StudentReportPage student={selectedStudent} onBack={handleBackToDashboard} />
          default:
              return <TeacherDashboardPage teacher={mockData.teacherUser} classData={mockData.classData} onSelectStudent={handleSelectStudent} />
      }
  };
  
  if (isLoading && !isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh'}}>
           <CircularProgress />
        </Box>
      </ThemeProvider>
    )
  }

  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <LoginPage onLogin={handleLogin} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static" sx={{ background: '#1E1E1E', boxShadow: 'none', borderBottom: '1px solid #333' }}>
        <Toolbar>
          <School sx={{ mr: 2, color: 'primary.main' }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, cursor: 'pointer' }} onClick={() => setPage(userType === 'student' ? 'dashboard' : 'teacherDashboard')}>
            DisasterReady
          </Typography>
          
          {userType === 'student' && (
            <>
                <Button
                  color={page === 'leaderboard' ? "primary" : "inherit"}
                  startIcon={<Leaderboard />}
                  onClick={() => setPage('leaderboard')}
                  sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
                >
                  Leaderboard
                </Button>
                <Button
                  color={page === 'leaderboard' ? "primary" : "inherit"}
                  onClick={() => setPage('leaderboard')}
                  sx={{ display: { xs: 'inline-flex', sm: 'none' }, minWidth: 'auto', p: 1 }}
                >
                  <Leaderboard />
                </Button>
            </>
          )}

          <Box sx={{display: 'flex', alignItems: 'center', ml: {xs: 1, sm: 3}}}>
             <Avatar sx={{ bgcolor: 'secondary.main', width: 32, height: 32, fontSize: '1rem' }}>
                {userType === 'student' ? mockData.studentUser.avatar : mockData.teacherUser.avatar}
             </Avatar>
             <Typography variant="body1" sx={{ ml: 1.5, display: { xs: 'none', sm: 'block' } }}>
                {userType === 'student' ? mockData.studentUser.name : mockData.teacherUser.name}
             </Typography>
             <IconButton onClick={handleLogout} sx={{ml: 1}}>
                <Logout />
             </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
            transition={pageTransition}
          >
            {userType === 'student' ? renderStudentPage() : renderTeacherPage()}
          </motion.div>
        </AnimatePresence>
      </Container>
    </ThemeProvider>
  );
}


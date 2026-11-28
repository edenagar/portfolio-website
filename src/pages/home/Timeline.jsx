import React from 'react';
import Timeline from '@mui/lab/Timeline';
import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

const experience = [
  {
    category: "Work Experience",
    items: [
      {
        years: "Jul 2026 - Present",
        title: "AI Research Team Lead at Unframe",
        details: "Machine learning and improving agentic workflows."
      },
      {
        years: "Oct 2025 - Jul 2026",
        title: "AI Engineer at Unframe",
        details: "Machine learning and improving agentic processes."
      },
      {
        years: "Mar 2024 - Oct 2025",
        title: "Teaching Assistant at the Technion",
        details: "Introduction to Machine Learning, Numerical Analysis, Complex Analysis"
      },
      {
        years: "Mar 2023 - Oct 2025",
        title: "Researcher at the Technion",
        details: "Mathematical Foundations of Deep Learning Lab"
      },
      {
        years: "Feb 2021 - May 2023",
        title: "Full-Stack Developer at Wix Home",
        details: "Engineered and maintained dashboard features, improving backend performance and frontend UX."
      },
    ]
  },
  {
    category: "Education",
    items: [
      {
        years: "Mar 2023 - Oct 2025",
        title: "M.Sc. in Mathematics at Technion - Israel Institute of Technology",
        details: "GPA: 94. Mathematical foundations of deep learning; thesis research on graph neural networks under Dr. Ron Levie."
      },
      {
        years: "2019 - Apr 2023",
        title: "B.Sc. in Mathematics with Computer Science at Technion - Israel Institute of Technology",
        details: "Dean's Excellence Award recipient"
      }
    ]
  },
  {
    category: "Publications",
    items: [
      {
        years: "NeurIPS 2026 · Accepted poster",
        title: "Beyond Oversquashing: Understanding Signal Propagation in GNNs Via Observables",
        details: "Eden Nagar, Ya-Wei Eileen Lin, Ron Levie"
      }
    ]
  },
  {
    category: "Projects",
    items: [
      {
        title: "DNA sequence aligner",
        details: "Extended the Needleman-Wunsch algorithm with a normal weight distribution and built a UI for Prof. Ayelet Lamm's Lab at the Technion AI Hub."
      },
      {
        title: "Additional projects",
        details: "Deep learning, sequential analysis, face recognition, cryptography, and multi-agent systems."
      },
      {
        years: "2025",
        title: "2nd Place — Technion Hackathon"
      }
    ]
  }
];

const HorizontalTimeline = () => {
  return (
    <Box
      sx={{
        pt: { xs: 6, md: 10 },
        pb: 8,
        maxWidth: '980px',
        mx: 'auto',
      }}
    >
      {experience.map((section, sectionIndex) => (
        <Box key={sectionIndex} sx={{ mb: sectionIndex < experience.length - 1 ? 6 : 0 }}>
          <Typography
            variant="h3"
            component="h2"
            sx={{
              color: 'white',
              mb: 4,
              mt: sectionIndex > 0 ? 6 : 0,
              fontWeight: 600,
            }}
          >
            {section.category}
          </Typography>
          <Timeline
            sx={(theme) => ({
              position: 'left',
              [theme.breakpoints.down('sm')]: {
                position: 'left',
                flex: 0,
                padding: 0,
                marginLeft: theme.spacing(-2),
              },
              [`& .${timelineItemClasses.root}:before`]: {
                flex: 0,
                padding: 0
              }
            })}
          >
            {section.items.map((item, index) => (
              <TimelineItem key={index}>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" />
                  {index !== section.items.length - 1 && <TimelineConnector />}
                </TimelineSeparator>
                <TimelineContent sx={{ pb: 3 }}>
                  {item.years && <Typography
                    variant="caption"
                    component="p"
                    sx={{
                      color: 'white',
                      opacity: 0.7,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      fontWeight: 500,
                      mb: 1,
                    }}
                  >
                    {item.years}
                  </Typography>}
                  <Typography
                    variant="h6"
                    component="h3"
                    sx={{
                      color: 'white',
                      fontWeight: 500,
                      mb: item.details ? 1 : 0,
                      lineHeight: 1.4,
                    }}
                  >
                    {item.title}
                  </Typography>
                  {item.details && (
                    <Typography
                      variant="body2"
                      component="p"
                      sx={{
                        color: 'white',
                        opacity: 0.8,
                        lineHeight: 1.5,
                        maxWidth: '600px',
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {item.details}
                    </Typography>
                  )}
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </Box>
      ))}
    </Box>
  );
};

export default HorizontalTimeline;
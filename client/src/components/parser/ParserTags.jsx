import React from 'react';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';

const tags = [
  { label: 'නාම පද', color: '#e3f2fd', tooltip: 'නාම පද (Noun)' },
  { label: 'ක්‍රියා පද', color: '#fce4ec', tooltip: 'ක්‍රියා පද (Verb)' },
  { label: 'නාම විශේෂණ', color: '#fff3e0', tooltip: 'නාම විශේෂණ (Adjective)' },
  { label: 'ක්‍රියා විශේෂණ', color: '#ede7f6', tooltip: 'ක්‍රියා විශේෂණ (Adverb)' },
  { label: 'නිපාත', color: '#f1f8e9', tooltip: 'නිපාත (Nipatha)' },
  { label: 'කෘදන්ත', color: '#fffde7', tooltip: 'කෘදන්ත (Krudhantha)' },
  { label: 'උපසර්ග', color: '#e0f2f1', tooltip: 'උපසර්ග (Upasarga)' },
  { label: 'මිශ්‍ර ක්‍රියා', color: '#efebe9', tooltip: 'මිශ්‍ර ක්‍රියා (Mishrakkriya)' },
  { label: 'සමාස', color: '#eceff1', tooltip: 'සමාස (Samasa)' },
];

const ParserTags = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {tags.map((tag) => (
        <Tooltip title={tag.tooltip} key={tag.label} placement="left">
          <Chip label={tag.label} sx={{ backgroundColor: tag.color, width: 110 }} />
        </Tooltip>
      ))}
    </Box>
  );
};

export default ParserTags;

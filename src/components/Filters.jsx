import React from 'react'
import TextField from '@mui/material/TextField'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import InputLabel from '@mui/material/InputLabel'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import Box from '@mui/material/Box'
import SearchIcon from '@mui/icons-material/Search'
import InputAdornment from '@mui/material/InputAdornment'
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import SortIcon from '@mui/icons-material/Sort'

const filterStyles = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    background: 'white',
    transition: 'all 0.3s ease',
    '&:hover': {
      boxShadow: '0 4px 12px rgba(99, 102, 241, 0.15)',
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: '#6366f1',
      },
    },
    '&.Mui-focused': {
      boxShadow: '0 4px 16px rgba(99, 102, 241, 0.25)',
      '& .MuiOutlinedInput-notchedOutline': {
        borderColor: '#6366f1',
        borderWidth: '2px',
      },
    },
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#6366f1',
    fontWeight: 600,
  },
}

export default function Filters({
  search, onSearch,
  industry, onIndustry, industries,
  location, onLocation, locations,
  sortBy, onSortBy
}) {
  return (
    <Stack direction={{ xs:'column', sm:'row' }} spacing={2}>
      <TextField
        label="Search companies"
        placeholder="Search by name or industry..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        size="small"
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#6366f1' }} />
            </InputAdornment>
          ),
        }}
        sx={filterStyles}
      />

      <FormControl size="small" sx={{ minWidth: 160, ...filterStyles }}>
        <InputLabel>Industry</InputLabel>
        <Select 
          value={industry} 
          label="Industry" 
          onChange={(e) => onIndustry(e.target.value)}
          startAdornment={
            <InputAdornment position="start">
              <BusinessCenterIcon sx={{ color: '#6366f1', ml: -0.5 }} />
            </InputAdornment>
          }
        >
          {industries.map((i) => (
            <MenuItem 
              key={i} 
              value={i}
              sx={{
                borderRadius: '8px',
                mx: 1,
                my: 0.5,
                '&:hover': {
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                },
              }}
            >
              {i}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 180, ...filterStyles }}>
        <InputLabel>Location</InputLabel>
        <Select 
          value={location} 
          label="Location" 
          onChange={(e) => onLocation(e.target.value)}
          startAdornment={
            <InputAdornment position="start">
              <LocationOnIcon sx={{ color: '#ec4899', ml: -0.5 }} />
            </InputAdornment>
          }
        >
          {locations.map((l) => (
            <MenuItem 
              key={l} 
              value={l}
              sx={{
                borderRadius: '8px',
                mx: 1,
                my: 0.5,
                '&:hover': {
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                },
              }}
            >
              {l}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Box sx={{ minWidth: 200 }}>
        <FormControl size="small" fullWidth sx={filterStyles}>
          <InputLabel>Sort by</InputLabel>
          <Select
            value={`${sortBy.key}_${sortBy.dir}`}
            label="Sort by"
            onChange={(e) => {
              const [key, dir] = e.target.value.split('_')
              onSortBy({ key, dir })
            }}
            startAdornment={
              <InputAdornment position="start">
                <SortIcon sx={{ color: '#8b5cf6', ml: -0.5 }} />
              </InputAdornment>
            }
          >
            <MenuItem value="name_asc" sx={{ borderRadius: '8px', mx: 1, my: 0.5 }}>Name (A → Z)</MenuItem>
            <MenuItem value="name_desc" sx={{ borderRadius: '8px', mx: 1, my: 0.5 }}>Name (Z → A)</MenuItem>
            <MenuItem value="employees_desc" sx={{ borderRadius: '8px', mx: 1, my: 0.5 }}>Employees (High → Low)</MenuItem>
            <MenuItem value="employees_asc" sx={{ borderRadius: '8px', mx: 1, my: 0.5 }}>Employees (Low → High)</MenuItem>
            <MenuItem value="founded_desc" sx={{ borderRadius: '8px', mx: 1, my: 0.5 }}>Founded (Newest)</MenuItem>
            <MenuItem value="founded_asc" sx={{ borderRadius: '8px', mx: 1, my: 0.5 }}>Founded (Oldest)</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Stack>
  )
}

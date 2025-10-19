import React, { useEffect, useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import CircularProgress from '@mui/material/CircularProgress'
import Alert from '@mui/material/Alert'
import Grid from '@mui/material/Grid'
import IconButton from '@mui/material/IconButton'
import RefreshIcon from '@mui/icons-material/Refresh'
import Filters from './Filters'
import CompanyTable from './CompanyTable'

export default function CompanyDirectory() {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Filter & UI state
  const [search, setSearch] = useState('')
  const [industry, setIndustry] = useState('All')
  const [location, setLocation] = useState('All')
  const [sortBy, setSortBy] = useState({ key: 'name', dir: 'asc' })

  useEffect(() => {
    fetchCompanies()
  }, [])

  const fetchCompanies = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/companies.json')
      if (!res.ok) throw new Error('Failed to fetch companies')
      const data = await res.json()
      setCompanies(data)
    } catch (err) {
      setError(err.message || 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  const industries = useMemo(() => ['All', ...Array.from(new Set(companies.map(c => c.industry)))], [companies])
  const locations = useMemo(() => ['All', ...Array.from(new Set(companies.map(c => c.location)))], [companies])

  // Apply filters + sorting
  const filtered = useMemo(() => {
    let out = companies.slice()
    if (search.trim()) {
      const s = search.toLowerCase()
      out = out.filter(c => c.name.toLowerCase().includes(s) || c.industry.toLowerCase().includes(s))
    }
    if (industry !== 'All') out = out.filter(c => c.industry === industry)
    if (location !== 'All') out = out.filter(c => c.location === location)

    out.sort((a, b) => {
      const aVal = a[sortBy.key]
      const bVal = b[sortBy.key]
      if (typeof aVal === 'string') {
        const cmp = aVal.localeCompare(bVal)
        return sortBy.dir === 'asc' ? cmp : -cmp
      } else {
        return sortBy.dir === 'asc' ? (aVal - bVal) : (bVal - aVal)
      }
    })

    return out
  }, [companies, search, industry, location, sortBy])

  return (
    <Paper 
      elevation={0}
      sx={{ 
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
        animation: 'fadeIn 0.8s ease-out 0.2s both',
        '@keyframes fadeIn': {
          from: {
            opacity: 0,
            transform: 'translateY(20px)',
          },
          to: {
            opacity: 1,
            transform: 'translateY(0)',
          },
        },
      }}
    >
      {/* Filters Section */}
      <Box 
        sx={{ 
          p: { xs: 2, md: 3 },
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(236, 72, 153, 0.05) 100%)',
          borderBottom: '1px solid rgba(99, 102, 241, 0.1)',
        }}
      >
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={10}>
            <Filters
              search={search}
              onSearch={setSearch}
              industry={industry}
              onIndustry={setIndustry}
              industries={industries}
              location={location}
              onLocation={setLocation}
              locations={locations}
              sortBy={sortBy}
              onSortBy={setSortBy}
            />
          </Grid>

          <Grid item xs={12} md={2} sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' } }}>
            <IconButton 
              onClick={fetchCompanies} 
              title="Reload"
              sx={{
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                color: 'white',
                width: 48,
                height: 48,
                boxShadow: '0 4px 14px rgba(99, 102, 241, 0.4)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                  transform: 'rotate(180deg) scale(1.1)',
                  boxShadow: '0 6px 20px rgba(99, 102, 241, 0.5)',
                },
              }}
            >
              <RefreshIcon />
            </IconButton>
          </Grid>
        </Grid>
      </Box>

      {/* Content Section */}
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        {loading ? (
          <Box 
            display="flex" 
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            p={8}
          >
            <CircularProgress 
              size={60}
              thickness={4}
              sx={{
                color: '#6366f1',
                mb: 2,
              }}
            />
          </Box>
        ) : error ? (
          <Alert 
            severity="error"
            sx={{
              borderRadius: '12px',
              '& .MuiAlert-icon': {
                fontSize: '28px',
              },
            }}
          >
            {error}
          </Alert>
        ) : (
          <CompanyTable companies={filtered} />
        )}
      </Box>
    </Paper>
  )
}

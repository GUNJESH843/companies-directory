import React, { useMemo, useState, useEffect } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Pagination,
  Stack,
  Typography,
  Box,
  useMediaQuery,
  Card,
  CardContent,
  Chip
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
import BusinessIcon from '@mui/icons-material/Business'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import PeopleIcon from '@mui/icons-material/People'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'

const ROWS_PER_PAGE = 5

export default function CompanyTable({ companies }) {
  const [page, setPage] = useState(1)
  const theme = useTheme()
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'))

  const total = companies.length
  const pageCount = Math.max(1, Math.ceil(total / ROWS_PER_PAGE))

  const pageData = useMemo(() => {
    const start = (page - 1) * ROWS_PER_PAGE
    return companies.slice(start, start + ROWS_PER_PAGE)
  }, [companies, page])

  // reset page if dataset shrinks
  useEffect(() => {
    if (page > pageCount) setPage(1)
  }, [pageCount, page])

  if (companies.length === 0) {
    return (
      <Box 
        sx={{ 
          textAlign: 'center', 
          py: 8,
          px: 3,
        }}
      >
        <Box
          sx={{
            width: 100,
            height: 100,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
          }}
        >
          <BusinessIcon sx={{ fontSize: 50, color: '#6366f1', opacity: 0.5 }} />
        </Box>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          No companies found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try adjusting your filters or search terms
        </Typography>
      </Box>
    )
  }

  return (
    <Box>
      {isSmall ? (
        <Stack spacing={2}>
          {pageData.map((c, index) => (
            <Card 
              key={c.id}
              elevation={0}
              sx={{
                borderRadius: '16px',
                border: '1px solid rgba(99, 102, 241, 0.1)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                background: 'white',
                overflow: 'hidden',
                animation: `slideUp 0.4s ease-out ${index * 0.05}s both`,
                '@keyframes slideUp': {
                  from: {
                    opacity: 0,
                    transform: 'translateY(20px)',
                  },
                  to: {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                },
                '&:hover': {
                  boxShadow: '0 12px 28px rgba(99, 102, 241, 0.2)',
                  transform: 'translateY(-4px)',
                  borderColor: '#6366f1',
                },
              }}
            >
              <Box
                sx={{
                  height: 4,
                  background: 'linear-gradient(90deg, #6366f1 0%, #ec4899 100%)',
                }}
              />
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" alignItems="flex-start" justifyContent="space-between" mb={2}>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      flexGrow: 1,
                    }}
                  >
                    {c.name}
                  </Typography>
                  <Chip 
                    icon={<TrendingUpIcon />}
                    label={c.industry}
                    size="small"
                    sx={{
                      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                      color: '#6366f1',
                      fontWeight: 600,
                      border: '1px solid rgba(99, 102, 241, 0.2)',
                    }}
                  />
                </Box>
                
                <Stack spacing={1.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <LocationOnIcon sx={{ fontSize: 18, color: '#ec4899' }} />
                    <Typography variant="body2" color="text.secondary">
                      {c.location}
                    </Typography>
                  </Box>
                  
                  <Box display="flex" alignItems="center" gap={3}>
                    <Box display="flex" alignItems="center" gap={1}>
                      <PeopleIcon sx={{ fontSize: 18, color: '#6366f1' }} />
                      <Typography variant="body2" fontWeight={600}>
                        {c.employees.toLocaleString()} employees
                      </Typography>
                    </Box>
                    
                    <Box display="flex" alignItems="center" gap={1}>
                      <CalendarTodayIcon sx={{ fontSize: 16, color: '#8b5cf6' }} />
                      <Typography variant="body2" color="text.secondary">
                        Est. {c.founded}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      ) : (
        <TableContainer 
          component={Paper} 
          elevation={0}
          sx={{ 
            borderRadius: '16px',
            border: '1px solid rgba(99, 102, 241, 0.1)',
            overflow: 'hidden',
          }}
        >
          <Table aria-label="companies table">
            <TableHead>
              <TableRow
                sx={{
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(236, 72, 153, 0.08) 100%)',
                }}
              >
                <TableCell sx={{ fontWeight: 700, fontSize: '0.875rem', color: '#6366f1' }}>
                  Company Name
                </TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.875rem', color: '#6366f1' }}>
                  Industry
                </TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: '0.875rem', color: '#6366f1' }}>
                  Location
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, fontSize: '0.875rem', color: '#6366f1' }}>
                  Employees
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, fontSize: '0.875rem', color: '#6366f1' }}>
                  Founded
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pageData.map((row, index) => (
                <TableRow 
                  key={row.id}
                  sx={{
                    animation: `fadeIn 0.4s ease-out ${index * 0.05}s both`,
                    '@keyframes fadeIn': {
                      from: { opacity: 0, transform: 'translateX(-10px)' },
                      to: { opacity: 1, transform: 'translateX(0)' },
                    },
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(236, 72, 153, 0.05) 100%)',
                      transform: 'scale(1.01)',
                    },
                    '&:last-child td, &:last-child th': { 
                      border: 0 
                    },
                  }}
                >
                  <TableCell 
                    component="th" 
                    scope="row"
                    sx={{ 
                      fontWeight: 600,
                      color: '#1e293b',
                      fontSize: '0.95rem',
                    }}
                  >
                    <Box display="flex" alignItems="center" gap={1}>
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                        }}
                      />
                      {row.name}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={row.industry}
                      size="small"
                      sx={{
                        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                        color: '#6366f1',
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                      }}
                    />
                  </TableCell>
                  <TableCell sx={{ color: '#64748b' }}>
                    <Box display="flex" alignItems="center" gap={0.5}>
                      <LocationOnIcon sx={{ fontSize: 16, color: '#ec4899' }} />
                      {row.location}
                    </Box>
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600, color: '#1e293b' }}>
                    {row.employees.toLocaleString()}
                  </TableCell>
                  <TableCell align="right" sx={{ color: '#64748b' }}>
                    {row.founded}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <Box 
        display="flex" 
        justifyContent="space-between" 
        alignItems="center" 
        mt={3}
        sx={{
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2,
        }}
      >
        <Box
          sx={{
            px: 3,
            py: 1,
            borderRadius: '12px',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
          }}
        >
          <Typography 
            variant="body2" 
            fontWeight={600}
            sx={{
              background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {total} {total === 1 ? 'company' : 'companies'} found
          </Typography>
        </Box>
        <Pagination
          count={pageCount}
          page={page}
          onChange={(e, p) => setPage(p)}
          color="primary"
          showFirstButton
          showLastButton
          size={isSmall ? 'small' : 'medium'}
          sx={{
            '& .MuiPaginationItem-root': {
              borderRadius: '10px',
              fontWeight: 600,
              transition: 'all 0.2s ease',
              '&:hover': {
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                transform: 'scale(1.1)',
              },
              '&.Mui-selected': {
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                color: 'white',
                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                },
              },
            },
          }}
        />
      </Box>
    </Box>
  )
}

import React, { useState, useRef } from "react";
import { Box, Paper, Typography, TextField, Button, Stack, MenuItem, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import { dialogFadeInScale } from "../../animations/dialogAnimations";
import { useMembers } from "../../hooks/api/useMembers";
import { useProjects } from "../../hooks/api/useProjects";

export default function CreateProject() {
  const navigate = useNavigate();
  const { members } = useMembers();
  const { createProject } = useProjects();
  const paperRef = useRef();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    techStack: "",
    status: "active",
    assignedMembers: []
  });

  useGSAP(() => {
    dialogFadeInScale(paperRef.current, { duration: 0.6 });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createProject({
        title: formData.title,
        description: formData.description,
        techStack: formData.techStack.split(',').map(s => s.trim()).filter(s => s),
        status: formData.status,
        members: formData.assignedMembers
      });
      navigate('/app/projects');
    } catch (error) {
      console.error('Error creating project:', error);
    }
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, backgroundColor: "background.default", minHeight: "100vh" }}>
      <Paper 
        ref={paperRef}
        sx={{ 
          p: { xs: 3, md: 5 }, 
          borderRadius: 4, 
          maxWidth: 800, 
          mx: "auto",
          boxShadow: '0 20px 60px rgba(0,0,0,0.1)'
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Create New Project
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Add a new project to your portfolio
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <TextField
              fullWidth
              label="Project Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
            />
            
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
            />
            
            <TextField
              fullWidth
              label="Tech Stack (comma separated)"
              value={formData.techStack}
              onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
              placeholder="React, Node.js, MongoDB"
              required
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
            />
            
            <TextField
              fullWidth
              select
              label="Status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
            </TextField>
            
            <TextField
              fullWidth
              select
              label="Assign Members (optional)"
              
              SelectProps={{ 
                multiple: true,
                displayEmpty: true,
                renderValue: (selected) => {
                  if (selected.length === 0) {
                    return <Box sx={{ color: 'text.secondary' }}>Select team members</Box>;
                  }
                  return (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((memberId) => {
                        const member = members.find(m => m._id === memberId);
                        return (
                          <Chip 
                            key={memberId} 
                            label={member?.name} 
                            size="small"
                            sx={{ 
                              background: 'linear-gradient(45deg, #667eea, #764ba2)',
                              color: 'white'
                            }}
                          />
                        );
                      })}
                    </Box>
                  );
                }
              }}
              value={formData.assignedMembers}
              onChange={(e) => setFormData({ ...formData, assignedMembers: e.target.value })}
              sx={{ 
                '& .MuiOutlinedInput-root': { borderRadius: 2 },
                '& .MuiInputLabel-root': { backgroundColor: 'background.paper', px: 1 }
              }}
            >
              {members.map((member) => (
                <MenuItem key={member._id} value={member._id}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: '50%',
                        background: 'linear-gradient(45deg, #667eea, #764ba2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '0.8rem'
                      }}
                    >
                      {member.name.charAt(0)}
                    </Box>
                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {member.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {member.role}
                      </Typography>
                    </Box>
                  </Box>
                </MenuItem>
              ))}
            </TextField>

            <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 4 }}>
              <Button 
                variant="outlined" 
                onClick={() => navigate('/app/projects')}
                sx={{ borderRadius: 2, px: 4 }}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                variant="contained"
                sx={{ 
                  borderRadius: 2, 
                  px: 4,
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 16px rgba(102, 126, 234, 0.4)',
                  }
                }}
              >
                Create Project
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}
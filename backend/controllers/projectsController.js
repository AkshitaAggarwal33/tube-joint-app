const Project = require('../models/Project');

/**
 * Create a new project
 */
async function createProject(req, res) {
  try {
    const { name, tubes, meta } = req.body;
    if (!name) return res.status(400).json({ error: 'name is required' });
    const p = new Project({ name, tubes: tubes || [], meta: meta || {} });
    await p.save();
    res.status(201).json(p);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
}

/**
 * List all projects
 */
async function listProjects(req, res) {
  try {
    const projects = await Project.find().sort({ createdAt: -1 }).lean();
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
}

/**
 * Get one project by id
 */
async function getProject(req, res) {
  try {
    const p = await Project.findById(req.params.id).lean();
    if (!p) return res.status(404).json({ error: 'not found' });
    res.json(p);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
}

/**
 * Update project (replace tubes or name/meta)
 */
async function updateProject(req, res) {
  try {
    const p = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean();
    if (!p) return res.status(404).json({ error: 'not found' });
    res.json(p);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
}

/**
 * Delete project
 */
async function deleteProject(req, res) {
  try {
    const p = await Project.findByIdAndDelete(req.params.id);
    if (!p) return res.status(404).json({ error: 'not found' });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'server error' });
  }
}

module.exports = {
  createProject,
  listProjects,
  getProject,
  updateProject,
  deleteProject
};

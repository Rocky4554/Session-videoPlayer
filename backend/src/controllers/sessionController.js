
const LiveSession = require('../models/LiveSession');
const { generateSessionId, generateUserUrl } = require('../utils/generateId');

exports.createSession = async (req, res) => {
  try {
    const uniqueId = generateSessionId();
    const baseUrl = req.body.baseUrl || 'http://localhost:3000';
    const userUrl = generateUserUrl(baseUrl, uniqueId);

    const newSession = new LiveSession({
      type: 'admin',
      unique_id: uniqueId,
      userurl: userUrl,
      participants: [{
        user_type: 'admin',
        joined_at: new Date()
      }]
    });

    await newSession.save();

    res.status(201).json({
      success: true,
      message: 'Session created successfully',
      data: {
        id: newSession._id,
        type: newSession.type,
        unique_id: newSession.unique_id,
        userurl: newSession.userurl,
        created_at: newSession.created_at
      }
    });
  } catch (error) {
    console.error('Error creating session:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create session',
      error: error.message
    });
  }
};


exports.getSession = async (req, res) => {
  try {
    const { unique_id } = req.params;

    const session = await LiveSession.findOne({ unique_id, is_active: true });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found or expired'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: session._id,
        type: session.type,
        unique_id: session.unique_id,
        userurl: session.userurl,
        created_at: session.created_at,
        is_active: session.is_active,
        participants: session.participants
      }
    });
  } catch (error) {
    console.error('Error fetching session:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch session',
      error: error.message
    });
  }
};

exports.joinSession = async (req, res) => {
  try {
    const { unique_id } = req.params;

    const session = await LiveSession.findOne({ unique_id, is_active: true });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found or expired'
      });
    }

    session.participants.push({
      user_type: 'student',
      joined_at: new Date()
    });

    await session.save();

    res.status(200).json({
      success: true,
      message: 'Joined session successfully',
      data: {
        id: session._id,
        unique_id: session.unique_id,
        userurl: session.userurl,
        participants_count: session.participants.length
      }
    });
  } catch (error) {
    console.error('Error joining session:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to join session',
      error: error.message
    });
  }
};


exports.getAllSessions = async (req, res) => {
  try {
    const sessions = await LiveSession.find({ is_active: true })
      .sort({ created_at: -1 })
      .limit(50);

    res.status(200).json({
      success: true,
      count: sessions.length,
      data: sessions
    });
  } catch (error) {
    console.error('Error fetching sessions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch sessions',
      error: error.message
    });
  }
};

exports.endSession = async (req, res) => {
  try {
    const { unique_id } = req.params;

    const session = await LiveSession.findOneAndUpdate(
      { unique_id },
      { is_active: false },
      { new: true }
    );

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Session ended successfully',
      data: session
    });
  } catch (error) {
    console.error('Error ending session:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to end session',
      error: error.message
    });
  }
};

exports.deleteSession = async (req, res) => {
  try {
    const { unique_id } = req.params;

    const session = await LiveSession.findOneAndDelete({ unique_id });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Session deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting session:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete session',
      error: error.message
    });
  }
};

exports.getSessionStats = async (req, res) => {
  try {
    const { unique_id } = req.params;

    const session = await LiveSession.findOne({ unique_id });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    const stats = {
      unique_id: session.unique_id,
      total_participants: session.participants.length,
      admin_count: session.participants.filter(p => p.user_type === 'admin').length,
      student_count: session.participants.filter(p => p.user_type === 'student').length,
      created_at: session.created_at,
      is_active: session.is_active,
      duration_minutes: Math.floor((new Date() - session.created_at) / 1000 / 60)
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
      error: error.message
    });
  }
};

exports.healthCheck = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
}
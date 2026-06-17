import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';
import { OAuth2Client } from 'google-auth-library';
import { sendOTPEmail } from '../utils/sendEmail.js';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
export const authUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      if (user.isBlocked) {
        return res.status(403).json({ message: 'Your account has been blocked' });
      }

      if (!user.isVerified) {
        // Generate new OTP for incomplete registration
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.otp = otp;
        user.otpExpires = new Date(Date.now() + 5 * 60 * 1000);
        await user.save();

        console.log(`\n====================================`);
        console.log(`🔑 SECURE REGISTRATION OTP FOR ${email}: [ ${otp} ]`);
        console.log(`====================================\n`);

        sendOTPEmail(email, otp);
        return res.status(401).json({
          message: 'Account not verified. OTP sent to complete registration.',
          unverified: true,
        });
      }

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        isAdmin: user.isAdmin,
        isVendor: user.isVendor,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      if (userExists.isVerified) {
        return res.status(400).json({ message: 'User already exists' });
      }
      
      // If user exists but not verified, update details and generate new OTP
      userExists.name = name;
      userExists.password = password;
      
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      userExists.otp = otp;
      userExists.otpExpires = new Date(Date.now() + 5 * 60 * 1000);
      await userExists.save();

      console.log(`\n====================================`);
      console.log(`🔑 SECURE REGISTRATION OTP FOR ${email}: [ ${otp} ]`);
      console.log(`====================================\n`);

      sendOTPEmail(email, otp);
      return res.status(200).json({ message: 'OTP sent successfully! Please verify to complete registration.' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000);

    const user = await User.create({
      name,
      email,
      password,
      isVerified: false,
      otp,
      otpExpires,
    });

    if (user) {
      console.log(`\n====================================`);
      console.log(`🔑 SECURE REGISTRATION OTP FOR ${email}: [ ${otp} ]`);
      console.log(`====================================\n`);

      sendOTPEmail(email, otp);
      res.status(201).json({
        message: 'OTP sent successfully! Please verify to complete registration.',
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle Block/Unblock user
// @route   PUT /api/users/:id/block
// @access  Private/Admin
export const toggleBlockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (user) {
      if (user.isAdmin) {
        return res.status(400).json({ message: 'Cannot block an admin user' });
      }

      user.isBlocked = !user.isBlocked;
      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        isBlocked: updatedUser.isBlocked,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth user with Google token
// @route   POST /api/users/google-login
// @access  Public
export const googleLogin = async (req, res) => {
  const { credential } = req.body;

  try {
    // Verify the Google ID Token
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { email, name, email_verified } = payload;

    if (!email_verified) {
      return res.status(400).json({ message: 'Google email is not verified' });
    }

    // Check if user exists
    let user = await User.findOne({ email });

    if (!user) {
      // Create user if they don't exist
      user = await User.create({
        name,
        email,
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({ message: 'Your account has been blocked' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      isVendor: user.isVendor,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: 'Google authentication failed: ' + error.message });
  }
};

// @desc    Generate OTP and send email
// @route   POST /api/users/send-otp
// @access  Public
export const sendOTPController = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  try {
    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes validity

    // Find user by email or create a new one
    let user = await User.findOne({ email });

    if (!user) {
      // Create user placeholder (passwordless register)
      const randomName = email.split('@')[0];
      user = await User.create({
        name: randomName,
        email,
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({ message: 'Your account has been blocked' });
    }

    // Save OTP to DB
    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    // PRINT OTP TO CONSOLE FOR TESTING
    console.log(`\n====================================`);
    console.log(`🔑 SECURE OTP FOR ${email}: [ ${otp} ]`);
    console.log(`====================================\n`);

    // Send the email (async, doesn't block response)
    sendOTPEmail(email, otp);

    res.json({ message: 'OTP sent successfully to your email!' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Verify OTP and return user JWT
// @route   POST /api/users/verify-otp
// @access  Public
export const verifyOTPController = async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ message: 'Email and OTP are required' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.isBlocked) {
      return res.status(403).json({ message: 'Your account has been blocked' });
    }

    // Check OTP and validity
    if (!user.otp || user.otp !== otp || new Date() > user.otpExpires) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Clear OTP fields after successful verification
    user.otp = undefined;
    user.otpExpires = undefined;
    user.isVerified = true;
    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      isVendor: user.isVendor,
      token: generateToken(user._id),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

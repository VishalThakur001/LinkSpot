const UploadSchema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  originalName: {
    type: String
  },
  key: {
    type: String,
    required: true,
    unique: true
  },
  url: {
    type: String
  },
  mimetype: {
    type: String
  },
  size: {
    type: Number
  },
  provider: {
    type: String,
    enum: ['youtube','instagram','twitter','vimeo'],
    default: null
  },
  embedId: {
    type: String
  },
  isDeleted: {
    type: Boolean,
    default: false
  },
  usageCount: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

// Indexes
UploadSchema.index({ user: 1, provider: 1 });

export const Upload = mongoose.model('Upload', UploadSchema);

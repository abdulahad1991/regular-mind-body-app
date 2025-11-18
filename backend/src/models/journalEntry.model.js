const { DataTypes } = require('sequelize');
const crypto = require('crypto');

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default_32_character_key_here!!';
const IV_LENGTH = 16;

function encrypt(text) {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return iv.toString('hex') + ':' + encrypted.toString('hex');
}

function decrypt(text) {
  const textParts = text.split(':');
  const iv = Buffer.from(textParts.shift(), 'hex');
  const encryptedText = Buffer.from(textParts.join(':'), 'hex');
  const decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(ENCRYPTION_KEY), iv);
  let decrypted = decipher.update(encryptedText);
  decrypted = Buffer.concat([decrypted, decipher.final()]);
  return decrypted.toString();
}

module.exports = (sequelize) => {
  const JournalEntry = sequelize.define('JournalEntry', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    content_encrypted: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    prompt: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  }, {
    tableName: 'journal_entries',
    underscored: true,
    hooks: {
      beforeCreate: (entry) => {
        if (entry.content_encrypted) {
          entry.content_encrypted = encrypt(entry.content_encrypted);
        }
      },
      beforeUpdate: (entry) => {
        if (entry.changed('content_encrypted')) {
          entry.content_encrypted = encrypt(entry.content_encrypted);
        }
      },
    },
  });

  JournalEntry.prototype.getContent = function() {
    try {
      return decrypt(this.content_encrypted);
    } catch (error) {
      return '';
    }
  };

  JournalEntry.prototype.toJSON = function() {
    const values = { ...this.get() };
    values.content = this.getContent();
    delete values.content_encrypted;
    return values;
  };

  return JournalEntry;
};

import 'package:equatable/equatable.dart';

class UserModel extends Equatable {
  final String id;
  final String? email;
  final String? name;
  final bool isAnonymous;
  final bool isPremium;
  final DateTime createdAt;
  final OliveSettings oliveSettings;
  final UserPreferences preferences;

  const UserModel({
    required this.id,
    this.email,
    this.name,
    this.isAnonymous = false,
    this.isPremium = false,
    required this.createdAt,
    required this.oliveSettings,
    required this.preferences,
  });

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id: json['id'] as String,
      email: json['email'] as String?,
      name: json['name'] as String?,
      isAnonymous: json['isAnonymous'] as bool? ?? false,
      isPremium: json['isPremium'] as bool? ?? false,
      createdAt: DateTime.parse(json['createdAt'] as String),
      oliveSettings: OliveSettings.fromJson(json['oliveSettings'] as Map<String, dynamic>),
      preferences: UserPreferences.fromJson(json['preferences'] as Map<String, dynamic>),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'email': email,
      'name': name,
      'isAnonymous': isAnonymous,
      'isPremium': isPremium,
      'createdAt': createdAt.toIso8601String(),
      'oliveSettings': oliveSettings.toJson(),
      'preferences': preferences.toJson(),
    };
  }

  UserModel copyWith({
    String? id,
    String? email,
    String? name,
    bool? isAnonymous,
    bool? isPremium,
    DateTime? createdAt,
    OliveSettings? oliveSettings,
    UserPreferences? preferences,
  }) {
    return UserModel(
      id: id ?? this.id,
      email: email ?? this.email,
      name: name ?? this.name,
      isAnonymous: isAnonymous ?? this.isAnonymous,
      isPremium: isPremium ?? this.isPremium,
      createdAt: createdAt ?? this.createdAt,
      oliveSettings: oliveSettings ?? this.oliveSettings,
      preferences: preferences ?? this.preferences,
    );
  }

  @override
  List<Object?> get props => [id, email, name, isAnonymous, isPremium, createdAt];
}

class OliveSettings extends Equatable {
  final String theme;
  final String personalityStyle;

  const OliveSettings({
    this.theme = 'default',
    this.personalityStyle = 'gentle',
  });

  factory OliveSettings.fromJson(Map<String, dynamic> json) {
    return OliveSettings(
      theme: json['theme'] as String? ?? 'default',
      personalityStyle: json['personalityStyle'] as String? ?? 'gentle',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'theme': theme,
      'personalityStyle': personalityStyle,
    };
  }

  @override
  List<Object?> get props => [theme, personalityStyle];
}

class UserPreferences extends Equatable {
  final String favoriteActivity;
  final bool notificationsEnabled;
  final String notificationTime;
  final bool soundEnabled;
  final bool localStorageOnly;

  const UserPreferences({
    this.favoriteActivity = 'breathing',
    this.notificationsEnabled = true,
    this.notificationTime = '09:00',
    this.soundEnabled = true,
    this.localStorageOnly = false,
  });

  factory UserPreferences.fromJson(Map<String, dynamic> json) {
    return UserPreferences(
      favoriteActivity: json['favoriteActivity'] as String? ?? 'breathing',
      notificationsEnabled: json['notificationsEnabled'] as bool? ?? true,
      notificationTime: json['notificationTime'] as String? ?? '09:00',
      soundEnabled: json['soundEnabled'] as bool? ?? true,
      localStorageOnly: json['localStorageOnly'] as bool? ?? false,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'favoriteActivity': favoriteActivity,
      'notificationsEnabled': notificationsEnabled,
      'notificationTime': notificationTime,
      'soundEnabled': soundEnabled,
      'localStorageOnly': localStorageOnly,
    };
  }

  @override
  List<Object?> get props => [favoriteActivity, notificationsEnabled, notificationTime, soundEnabled, localStorageOnly];
}

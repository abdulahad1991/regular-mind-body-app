class User {
  final String id;
  final String? email;
  final String? name;
  final bool isPremium;
  final bool isAnonymous;
  final DateTime createdAt;

  User({
    required this.id,
    this.email,
    this.name,
    this.isPremium = false,
    this.isAnonymous = false,
    required this.createdAt,
  });

  factory User.fromJson(Map<String, dynamic> json) {
    return User(
      id: json['id'],
      email: json['email'],
      name: json['name'],
      isPremium: json['is_premium'] ?? false,
      isAnonymous: json['is_anonymous'] ?? false,
      createdAt: DateTime.parse(json['created_at']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'email': email,
      'name': name,
      'is_premium': isPremium,
      'is_anonymous': isAnonymous,
      'created_at': createdAt.toIso8601String(),
    };
  }
}

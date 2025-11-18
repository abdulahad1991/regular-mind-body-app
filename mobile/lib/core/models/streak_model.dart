import 'package:equatable/equatable.dart';

class StreakModel extends Equatable {
  final String id;
  final String odlerId;
  final int currentStreak;
  final int longestStreak;
  final DateTime lastCompletedDate;
  final int totalCompletions;
  final OliveGrowthStage growthStage;
  final List<String> completedDates;

  const StreakModel({
    required this.id,
    required this.userId,
    this.currentStreak = 0,
    this.longestStreak = 0,
    required this.lastCompletedDate,
    this.totalCompletions = 0,
    this.growthStage = OliveGrowthStage.seed,
    this.completedDates = const [],
  });

  String get userId => odlerId;

  factory StreakModel.fromJson(Map<String, dynamic> json) {
    return StreakModel(
      id: json['id'] as String,
      userId: json['userId'] as String,
      currentStreak: json['currentStreak'] as int? ?? 0,
      longestStreak: json['longestStreak'] as int? ?? 0,
      lastCompletedDate: DateTime.parse(json['lastCompletedDate'] as String),
      totalCompletions: json['totalCompletions'] as int? ?? 0,
      growthStage: OliveGrowthStage.values.firstWhere(
        (e) => e.name == json['growthStage'],
        orElse: () => OliveGrowthStage.seed,
      ),
      completedDates: (json['completedDates'] as List<dynamic>?)
              ?.map((e) => e as String)
              .toList() ??
          [],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'userId': odlerId,
      'currentStreak': currentStreak,
      'longestStreak': longestStreak,
      'lastCompletedDate': lastCompletedDate.toIso8601String(),
      'totalCompletions': totalCompletions,
      'growthStage': growthStage.name,
      'completedDates': completedDates,
    };
  }

  StreakModel copyWith({
    String? id,
    String? odlerId,
    int? currentStreak,
    int? longestStreak,
    DateTime? lastCompletedDate,
    int? totalCompletions,
    OliveGrowthStage? growthStage,
    List<String>? completedDates,
  }) {
    return StreakModel(
      id: id ?? this.id,
      userId: odlerId ?? this.odlerId,
      currentStreak: currentStreak ?? this.currentStreak,
      longestStreak: longestStreak ?? this.longestStreak,
      lastCompletedDate: lastCompletedDate ?? this.lastCompletedDate,
      totalCompletions: totalCompletions ?? this.totalCompletions,
      growthStage: growthStage ?? this.growthStage,
      completedDates: completedDates ?? this.completedDates,
    );
  }

  @override
  List<Object?> get props => [id, odlerId, currentStreak, longestStreak, lastCompletedDate, totalCompletions, growthStage];
}

enum OliveGrowthStage {
  seed,       // 0-3 days
  sprout,     // 4-7 days
  seedling,   // 8-14 days
  sapling,    // 15-30 days
  youngTree,  // 31-60 days
  tree,       // 61-90 days
  floweringTree, // 91+ days
}

extension OliveGrowthStageExtension on OliveGrowthStage {
  String get displayName {
    switch (this) {
      case OliveGrowthStage.seed:
        return 'Seed';
      case OliveGrowthStage.sprout:
        return 'Sprout';
      case OliveGrowthStage.seedling:
        return 'Seedling';
      case OliveGrowthStage.sapling:
        return 'Sapling';
      case OliveGrowthStage.youngTree:
        return 'Young Tree';
      case OliveGrowthStage.tree:
        return 'Tree';
      case OliveGrowthStage.floweringTree:
        return 'Flowering Tree';
    }
  }

  int get minDays {
    switch (this) {
      case OliveGrowthStage.seed:
        return 0;
      case OliveGrowthStage.sprout:
        return 4;
      case OliveGrowthStage.seedling:
        return 8;
      case OliveGrowthStage.sapling:
        return 15;
      case OliveGrowthStage.youngTree:
        return 31;
      case OliveGrowthStage.tree:
        return 61;
      case OliveGrowthStage.floweringTree:
        return 91;
    }
  }

  static OliveGrowthStage fromStreak(int streak) {
    if (streak >= 91) return OliveGrowthStage.floweringTree;
    if (streak >= 61) return OliveGrowthStage.tree;
    if (streak >= 31) return OliveGrowthStage.youngTree;
    if (streak >= 15) return OliveGrowthStage.sapling;
    if (streak >= 8) return OliveGrowthStage.seedling;
    if (streak >= 4) return OliveGrowthStage.sprout;
    return OliveGrowthStage.seed;
  }
}

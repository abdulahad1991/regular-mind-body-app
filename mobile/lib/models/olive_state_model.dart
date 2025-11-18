class OliveState {
  final String id;
  final int growthLevel;
  final String currentStage;
  final bool isTired;
  final int totalCompletions;
  final List<String> unlockedDecorations;

  OliveState({
    required this.id,
    required this.growthLevel,
    required this.currentStage,
    this.isTired = false,
    this.totalCompletions = 0,
    this.unlockedDecorations = const [],
  });

  factory OliveState.fromJson(Map<String, dynamic> json) {
    return OliveState(
      id: json['id'],
      growthLevel: json['growth_level'] ?? 0,
      currentStage: json['current_stage'] ?? 'seed',
      isTired: json['is_tired'] ?? false,
      totalCompletions: json['total_completions'] ?? 0,
      unlockedDecorations: (json['unlocked_decorations'] as List?)
          ?.map((e) => e.toString())
          .toList() ?? [],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'growth_level': growthLevel,
      'current_stage': currentStage,
      'is_tired': isTired,
      'total_completions': totalCompletions,
      'unlocked_decorations': unlockedDecorations,
    };
  }

  static String stageFromLevel(int level) {
    if (level < 5) return 'seed';
    if (level < 15) return 'sprout';
    if (level < 30) return 'sapling';
    if (level < 50) return 'young_tree';
    if (level < 100) return 'mature_tree';
    return 'flowering';
  }
}

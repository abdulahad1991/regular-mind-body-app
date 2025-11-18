import 'package:share_plus/share_plus.dart';

class ShareService {
  Future<void> shareOliveGrowth({
    required int streakCount,
    required String growthStage,
  }) async {
    final message = '''
I've been nurturing my mind with Regular Mind & Body!

Current streak: $streakCount days
Olive's growth: $growthStage

Join me on this calming journey!
    '''.trim();

    await Share.share(message);
  }

  Future<void> shareStreakMilestone(int streakCount) async {
    final message = '''
I just hit a $streakCount day streak on Regular Mind & Body!

Taking 2 minutes each day to care for my mind.

#RegularMindBody #MentalWellness #SelfCare
    '''.trim();

    await Share.share(message);
  }

  Future<void> shareAchievement({
    required String achievementName,
    required String description,
  }) async {
    final message = '''
I just unlocked "$achievementName" on Regular Mind & Body!

$description

#RegularMindBody #Achievement
    '''.trim();

    await Share.share(message);
  }

  Future<void> shareWithImage({
    required String message,
    required String imagePath,
  }) async {
    await Share.shareXFiles(
      [XFile(imagePath)],
      text: message,
    );
  }
}

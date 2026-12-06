import { Share, Alert, Platform } from 'react-native';

export interface ShareItemParams {
  id: number;
  title: string;
  summary?: string;
}

/**
 * Twist Feature: Share & Deep Link
 * Generates an 'orbit://item/<id>' deep link and presents the native OS Share dialog.
 */
export const shareItem = async ({ id, title, summary }: ShareItemParams): Promise<boolean> => {
  try {
    const deepLinkUrl = `orbit://item/${id}`;
    const summaryText = summary ? `\n\n${summary}` : '';
    const message = `${title}\nOpen in Orbit: ${deepLinkUrl}${summaryText}`;

    const result = await Share.share(
      {
        title,
        message,
        url: Platform.OS === 'ios' ? deepLinkUrl : undefined,
      },
      {
        dialogTitle: `Share "${title}"`,
        subject: title,
      }
    );

    if (result.action === Share.sharedAction) {
      return true;
    }
    return false;
  } catch (error: any) {
    Alert.alert('Share Failed', error?.message || 'Could not open share dialog.');
    return false;
  }
};

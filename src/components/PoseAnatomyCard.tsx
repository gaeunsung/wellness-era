import React from 'react';
import { View, Text, Image, ScrollView, TouchableWithoutFeedback } from 'react-native';
import styled from 'styled-components/native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSequence, withRepeat, Easing } from 'react-native-reanimated';
import { Pose } from '../types/types';
import { COLORS } from '../theme/colors';

interface PoseAnatomyCardProps {
  pose: Pose;
}

// --- Styled Components ---

const Card = styled.View`
  background-color: ${COLORS.Eggshell};
  border-radius: 20px;
  padding: 20px;
  margin: 16px;
  shadow-color: #000;
  shadow-offset: 0px 4px;
  shadow-opacity: 0.15;
  shadow-radius: 8px;
  elevation: 5;
  position: relative;
`;

const ImageContainer = styled.View`
  position: relative;
  width: 100%;
  height: 300px;
  margin-bottom: 20px;
  border-radius: 15px;
  overflow: hidden;
  background-color: ${COLORS.LavenderFog};
`;

const PoseImage = styled.Image`
  width: 100%;
  height: 100%;
`;

const HighlightOverlay = styled(Animated.View)`
  position: absolute;
  background-color: rgba(224, 122, 95, 0.4); /* BurntPeach with opacity */
  border-radius: 20px;
`;

const InfoContainer = styled.View`
  width: 100%;
  margin-bottom: 20px;
`;

const KoreanName = styled.Text`
  font-size: 28px;
  font-weight: 700;
  color: ${COLORS.Ganache};
  margin-bottom: 6px;
`;

const SubNames = styled.Text`
  font-size: 15px;
  color: ${COLORS.Ganache};
  opacity: 0.7;
  margin-bottom: 16px;
`;

const GuideText = styled.Text`
  font-size: 16px;
  color: ${COLORS.BurntPeach};
  font-style: italic;
  line-height: 24px;
  margin-bottom: 16px;
`;

const MuscleLabel = styled.Text`
  font-size: 14px;
  font-weight: 600;
  color: ${COLORS.MutedTeal};
  text-transform: uppercase;
  margin-bottom: 8px;
  letter-spacing: 1px;
`;

const MuscleList = styled.Text`
  font-size: 16px;
  color: ${COLORS.Ganache};
  opacity: 0.8;
`;

const PrerequisiteContainer = styled.View`
  width: 100%;
  border-top-width: 2px;
  border-top-color: ${COLORS.LavenderFog};
  padding-top: 16px;
`;

const PrerequisiteTitle = styled.Text`
  font-size: 16px;
  font-weight: 600;
  color: ${COLORS.Ganache};
  margin-bottom: 12px;
`;

const PrePoseCard = styled.View`
  background-color: ${COLORS.ApricotCream};
  border-radius: 12px;
  padding: 12px 16px;
  margin-right: 10px;
  border-width: 1px;
  border-color: ${COLORS.BurntPeach};
`;

const PrePoseText = styled.Text`
  font-size: 14px;
  color: ${COLORS.Ganache};
  font-weight: 500;
`;

const EmptyPrerequisite = styled.Text`
  font-size: 14px;
  color: ${COLORS.Ganache};
  opacity: 0.5;
  font-style: italic;
`;

// --- Main Component ---

const PoseAnatomyCard: React.FC<PoseAnatomyCardProps> = ({ pose }) => {
  const highlightOpacity = useSharedValue(0);

  // Coordinate config for distinct poses (MVP approximation)
  // Percentages: top, left, width, height relative to container
  const getHighlightStyle = (poseId: string) => {
    let coords = { top: '0%', left: '0%', width: '100%', height: '100%' };

    switch (poseId) {
      case 'pose_001': // DownDog - Hamstrings/Back of legs
        coords = { top: '40%', left: '20%', width: '30%', height: '40%' };
        break;
      case 'pose_002': // Warrior II - Legs (Quads)
        coords = { top: '50%', left: '30%', width: '40%', height: '30%' };
        break;
      case 'pose_003': // Tree Pose - Standing Leg
        coords = { top: '40%', left: '40%', width: '20%', height: '50%' };
        break;
      default:
        break;
    }
    return coords;
  };

  const targetCoords = getHighlightStyle(pose.id);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: highlightOpacity.value,
    };
  });

  const triggerAnimation = () => {
    // Pulse effect: fade in -> fade out
    highlightOpacity.value = withSequence(
      withTiming(1, { duration: 800, easing: Easing.inOut(Easing.ease) }),
      withTiming(0, { duration: 800, easing: Easing.inOut(Easing.ease) })
    );
  };

  // Temporary placeholder - in production, use require() for local images
  const imageSource = {
    uri: pose.imageUrl.startsWith('http')
      ? pose.imageUrl
      : `https://via.placeholder.com/400x600/E07A5F/FFFFFF?text=${encodeURIComponent(pose.names.en)}`
  };

  return (
    <Card>
      {/* 2D Pose Illustration with Interactive Highlight */}
      <TouchableWithoutFeedback onPress={triggerAnimation}>
        <ImageContainer>
          <PoseImage source={imageSource} resizeMode="contain" />
          <HighlightOverlay
            style={[animatedStyle, targetCoords as any]}
          />
        </ImageContainer>
      </TouchableWithoutFeedback>

      {/* Pose Names & Guide */}
      <InfoContainer>
        <KoreanName>{pose.names.kr}</KoreanName>
        <SubNames>{pose.names.en} / {pose.names.san}</SubNames>
        <GuideText>{pose.mindfulGuide}</GuideText>

        <MuscleLabel>Target Muscles</MuscleLabel>
        <MuscleList>{pose.targetMuscles.join(' · ')}</MuscleList>
      </InfoContainer>

      {/* Prerequisite Flow Section */}
      <PrerequisiteContainer>
        <PrerequisiteTitle>선행 수련 (Prerequisite Flow)</PrerequisiteTitle>
        {pose.prerequisitePoses.length > 0 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {pose.prerequisitePoses.map((prePoseName, index) => (
              <PrePoseCard key={index}>
                <PrePoseText>{prePoseName}</PrePoseText>
              </PrePoseCard>
            ))}
          </ScrollView>
        ) : (
          <EmptyPrerequisite>기초 자세로 바로 시작 가능합니다</EmptyPrerequisite>
        )}
      </PrerequisiteContainer>
    </Card>
  );
};

export default PoseAnatomyCard;

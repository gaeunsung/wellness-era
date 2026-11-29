import React, { useState, useEffect } from 'react';
import { ScrollView, FlatList, Alert, Modal, TextInput, View } from 'react-native';
import styled from 'styled-components/native';
import { COLORS } from '../../theme/colors';
import { useRoute, useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';

// --- Types ---
interface LogEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood: string;
}

// --- Styled Components ---

const Container = styled.View`
  flex: 1;
  background-color: ${COLORS.LavenderFog};
`;

const Header = styled.View`
  padding: 50px 20px 20px 20px;
  background-color: ${COLORS.LavenderFog};
`;

const Title = styled.Text`
  font-size: 28px;
  font-weight: 700;
  color: ${COLORS.Ganache};
`;

const Subtitle = styled.Text`
  font-size: 14px;
  color: ${COLORS.Ganache};
  opacity: 0.7;
  margin-top: 4px;
`;

const LogList = styled.FlatList`
  flex: 1;
  padding: 20px;
`;

const LogCard = styled.View`
  background-color: ${COLORS.Eggshell};
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 15px;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.05;
  shadow-radius: 5px;
  elevation: 2;
`;

const DateText = styled.Text`
  font-size: 12px;
  color: ${COLORS.MutedTeal};
  font-weight: 700;
  margin-bottom: 8px;
`;

const LogTitle = styled.Text`
  font-size: 18px;
  font-weight: 600;
  color: ${COLORS.Ganache};
  margin-bottom: 6px;
`;

const LogContent = styled.Text`
  font-size: 14px;
  color: ${COLORS.Ganache};
  opacity: 0.8;
  line-height: 20px;
`;

const AddButton = styled.TouchableOpacity`
  position: absolute;
  bottom: 20px;
  right: 20px;
  width: 60px;
  height: 60px;
  border-radius: 30px;
  background-color: ${COLORS.BurntPeach};
  justify-content: center;
  align-items: center;
  shadow-color: #000;
  shadow-offset: 0px 4px;
  shadow-opacity: 0.3;
  shadow-radius: 4px;
  elevation: 5;
`;

// --- Modal Components ---
const ModalContainer = styled.View`
  flex: 1;
  background-color: rgba(0,0,0,0.5);
  justify-content: flex-end;
`;

const ModalContent = styled.View`
  background-color: ${COLORS.Eggshell};
  border-top-left-radius: 25px;
  border-top-right-radius: 25px;
  padding: 30px 20px;
  height: 80%;
`;

const ModalHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

const ModalTitle = styled.Text`
  font-size: 20px;
  font-weight: 700;
  color: ${COLORS.Ganache};
`;

const CloseButton = styled.TouchableOpacity`
  padding: 5px;
`;

const SaveButton = styled.TouchableOpacity`
  background-color: ${COLORS.BurntPeach};
  padding: 10px 20px;
  border-radius: 20px;
`;

const SaveButtonText = styled.Text`
  color: ${COLORS.Eggshell};
  font-weight: 600;
  font-size: 14px;
`;

const InputLabel = styled.Text`
  font-size: 14px;
  font-weight: 600;
  color: ${COLORS.Ganache};
  margin-bottom: 8px;
  margin-top: 15px;
`;

const StyledTextInput = styled.TextInput`
  background-color: #fff;
  border-radius: 10px;
  padding: 15px;
  font-size: 16px;
  color: ${COLORS.Ganache};
  border: 1px solid ${COLORS.LavenderFog};
`;

const TextArea = styled(StyledTextInput)`
  height: 150px;
  text-align-vertical: top;
`;

// --- Dummy Data ---
const INITIAL_LOGS: LogEntry[] = [
  {
    id: '1',
    date: '2026. 01. 30.',
    title: '첫 번째 수련',
    content: '호흡에 집중하며 몸의 감각을 깨우는 시간이었습니다.',
    mood: 'Calm',
  },
  {
    id: '2',
    date: '2026. 01. 28.',
    title: '저녁 요가',
    content: '하루의 피로를 푸는 가벼운 스트레칭 위주로 진행함.',
    mood: 'Relaxed',
  },
];

// --- Main Component ---

const MindfulLogScreen = () => {
  const route = useRoute<any>();
  const navigation = useNavigation();

  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [isModalVisible, setModalVisible] = useState(false);

  // New Log State
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  // Handle auto-open if sequence passed
  useEffect(() => {
    if (route.params?.practicedSequence) {
      const sequence = route.params.practicedSequence;
      const count = sequence.length;
      setNewTitle('수련 완료');
      setNewContent(`오늘 ${count}개의 동작을 수련했습니다. 집중과 호흡에 유의하며 진행함.`);
      setModalVisible(true);

      // Clear params to prevent reopening on generic re-renders (simple logic)
      navigation.setParams({ practicedSequence: undefined } as any);
    }
  }, [route.params]);

  const handleSave = () => {
    if (!newContent.trim()) {
      Alert.alert('알림', '내용을 입력해주세요.');
      return;
    }

    const newLog: LogEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('ko-KR', {
        year: 'numeric', month: '2-digit', day: '2-digit'
      }),
      title: newTitle || '오늘의 수련',
      content: newContent,
      mood: 'Focused',
    };

    setLogs([newLog, ...logs]);
    setModalVisible(false);
    setNewTitle('');
    setNewContent('');
  };

  const renderLogItem = ({ item }: { item: LogEntry }) => (
    <LogCard>
      <DateText>{item.date}</DateText>
      <LogTitle>{item.title}</LogTitle>
      <LogContent>{item.content}</LogContent>
    </LogCard>
  );

  return (
    <Container>
      <Header>
        <Title>수련 일지</Title>
        <Subtitle>나의 요가 여정을 기록합니다</Subtitle>
      </Header>

      <LogList
        data={logs}
        renderItem={renderLogItem as any}
        keyExtractor={(item: any) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      <AddButton onPress={() => setModalVisible(true)}>
        <Ionicons name="add" size={30} color={COLORS.Eggshell} />
      </AddButton>

      {/* Write Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <ModalContainer>
          <ModalContent>
            <ModalHeader>
              <CloseButton onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.Ganache} />
              </CloseButton>
              <ModalTitle>새로운 기록</ModalTitle>
              <SaveButton onPress={handleSave}>
                <SaveButtonText>저장</SaveButtonText>
              </SaveButton>
            </ModalHeader>

            <ScrollView>
              <InputLabel>제목</InputLabel>
              <StyledTextInput
                placeholder="제목을 입력하세요"
                value={newTitle}
                onChangeText={setNewTitle}
              />

              <InputLabel>내용</InputLabel>
              <TextArea
                placeholder="오늘의 수련은 어땠나요?"
                value={newContent}
                onChangeText={setNewContent}
                multiline
              />
            </ScrollView>
          </ModalContent>
        </ModalContainer>
      </Modal>
    </Container>
  );
};

export default MindfulLogScreen;

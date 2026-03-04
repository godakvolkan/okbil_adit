import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    FlatList,
    Modal,
    TextInput,
    Alert,
} from 'react-native';
import { Plus, ChevronRight, Filter, X } from 'lucide-react-native';
import { theme } from '../theme';
import { useTheme } from '../context/ThemeContext';

const MOCK_JOURNAL_ENTRIES = [
    {
        id: '1',
        date: '26 Şubat 2025',
        pain: 'Orta (4/10)',
        fatigue: 'Var',
        appetite: 'İyi',
    },
    {
        id: '2',
        date: '25 Şubat 2025',
        pain: 'Düşük (2/10)',
        fatigue: 'Yok',
        appetite: 'Az',
    },
    {
        id: '3',
        date: '24 Şubat 2025',
        pain: 'Yok (0/10)',
        fatigue: 'Yok',
        appetite: 'İyi',
    },
];

const JournalScreen = () => {
    const { isDarkMode, fontSize } = useTheme();
    const [modalVisible, setModalVisible] = useState(false);
    const [entries, setEntries] = useState(MOCK_JOURNAL_ENTRIES);
    const [newEntry, setNewEntry] = useState({
        pain: '',
        fatigue: 'Yok',
        appetite: 'İyi',
    });

    const containerStyle = [
        styles.container,
        isDarkMode && { backgroundColor: '#121212' }
    ];

    const textStyle = (baseStyle) => [
        baseStyle,
        isDarkMode && { color: '#FFFFFF' },
        { fontSize: (baseStyle.fontSize || 16) + (fontSize - 16) }
    ];

    const cardStyle = (baseStyle) => [
        baseStyle,
        isDarkMode && { backgroundColor: '#1E1E1E', borderColor: '#333' }
    ];

    const addEntry = () => {
        const entry = {
            id: (entries.length + 1).toString(),
            date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
            ...newEntry,
        };
        setEntries([entry, ...entries]);
        setModalVisible(false);
        setNewEntry({ pain: '', fatigue: 'Yok', appetite: 'İyi' });
        Alert.alert('Başarılı', 'Günlük kaydınız başarıyla eklendi.');
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={[cardStyle(styles.card), theme.shadows.soft]}
            onPress={() => Alert.alert('Detay', `${item.date} tarihli kayıt özeti.`)}
        >
            <View style={styles.cardHeader}>
                <Text style={textStyle(styles.dateText)}>{item.date}</Text>
                <ChevronRight color={isDarkMode ? '#666' : theme.colors.textLight} size={20} />
            </View>
            <View style={styles.cardBody}>
                <View style={styles.tagRow}>
                    <View style={[styles.tag, isDarkMode && { backgroundColor: '#333' }]}>
                        <Text style={[styles.tagText, isDarkMode && { color: '#AAA' }]}>Ağrı: {item.pain}</Text>
                    </View>
                    <View style={[styles.tag, isDarkMode && { backgroundColor: '#333' }]}>
                        <Text style={[styles.tagText, isDarkMode && { color: '#AAA' }]}>Halsizlik: {item.fatigue}</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={containerStyle}>
            <View style={styles.header}>
                <Text style={textStyle(styles.title)}>Belirti Günlüğü</Text>
                <TouchableOpacity
                    style={[styles.filterBtn, isDarkMode && { backgroundColor: '#333' }]}
                    onPress={() => Alert.alert('Filtrele', 'Kayıtları tarihe göre filtreleyin.')}
                >
                    <Filter color={isDarkMode ? '#FFF' : theme.colors.text} size={20} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={entries}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            <TouchableOpacity
                style={[styles.fab, theme.shadows.medium]}
                onPress={() => setModalVisible(true)}
            >
                <Plus color={theme.colors.white} size={28} />
            </TouchableOpacity>

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, isDarkMode && { backgroundColor: '#1E1E1E' }]}>
                        <View style={styles.modalHeader}>
                            <Text style={textStyle(styles.modalTitle)}>Yeni Kayıt Ekle</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <X color={isDarkMode ? '#FFF' : theme.colors.text} size={24} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            <Text style={textStyle(styles.inputLabel)}>Bugünkü Ağrı Seviyeniz (0-10)</Text>
                            <TextInput
                                style={[styles.input, isDarkMode && { backgroundColor: '#333', color: '#FFF', borderColor: '#444' }]}
                                placeholder="Örn: 3"
                                placeholderTextColor={isDarkMode ? '#666' : '#999'}
                                value={newEntry.pain}
                                onChangeText={(text) => setNewEntry({ ...newEntry, pain: text })}
                                keyboardType="numeric"
                            />

                            <Text style={textStyle(styles.inputLabel)}>Halsizlik Durumu</Text>
                            <View style={styles.optionRow}>
                                {['Yok', 'Az', 'Orta', 'Çok'].map((level) => (
                                    <TouchableOpacity
                                        key={level}
                                        style={[
                                            styles.optionBtn,
                                            newEntry.fatigue === level && styles.selectedOption,
                                            isDarkMode && { backgroundColor: '#333' },
                                            isDarkMode && newEntry.fatigue === level && { backgroundColor: theme.colors.primary }
                                        ]}
                                        onPress={() => setNewEntry({ ...newEntry, fatigue: level })}
                                    >
                                        <Text style={[
                                            styles.optionText,
                                            newEntry.fatigue === level && styles.selectedOptionText,
                                            isDarkMode && { color: '#AAA' },
                                            newEntry.fatigue === level && { color: theme.colors.white }
                                        ]}>{level}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <Text style={textStyle(styles.inputLabel)}>İştah</Text>
                            <View style={styles.optionRow}>
                                {['İyi', 'Normal', 'Kötü'].map((status) => (
                                    <TouchableOpacity
                                        key={status}
                                        style={[
                                            styles.optionBtn,
                                            newEntry.appetite === status && styles.selectedOption,
                                            isDarkMode && { backgroundColor: '#333' },
                                            isDarkMode && newEntry.appetite === status && { backgroundColor: theme.colors.primary }
                                        ]}
                                        onPress={() => setNewEntry({ ...newEntry, appetite: status })}
                                    >
                                        <Text style={[
                                            styles.optionText,
                                            newEntry.appetite === status && styles.selectedOptionText,
                                            isDarkMode && { color: '#AAA' },
                                            newEntry.appetite === status && { color: theme.colors.white }
                                        ]}>{status}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            <TouchableOpacity style={styles.saveBtn} onPress={addEntry}>
                                <Text style={styles.saveBtnText}>Kaydet</Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: theme.spacing.lg,
        paddingTop: theme.spacing.xl,
        marginBottom: theme.spacing.md,
    },
    title: {
        ...theme.typography.h1,
        color: theme.colors.text,
    },
    filterBtn: {
        width: 44,
        height: 44,
        borderRadius: theme.borderRadius.md,
        backgroundColor: theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        paddingHorizontal: theme.spacing.lg,
        paddingBottom: 100, // Space for FAB
    },
    card: {
        backgroundColor: theme.colors.white,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    dateText: {
        ...theme.typography.body,
        fontWeight: '600',
        color: theme.colors.text,
    },
    cardBody: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    stat: {
        flex: 1,
    },
    statLabel: {
        ...theme.typography.caption,
        color: theme.colors.textLight,
        marginBottom: 4,
    },
    statValue: {
        ...theme.typography.body,
        fontWeight: '500',
        color: theme.colors.text,
    },
    divider: {
        width: 1,
        height: 30,
        backgroundColor: theme.colors.border,
        marginHorizontal: theme.spacing.md,
    },
    fab: {
        position: 'absolute',
        bottom: theme.spacing.xl,
        right: theme.spacing.lg,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: theme.colors.white,
        borderTopLeftRadius: theme.borderRadius.xl,
        borderTopRightRadius: theme.borderRadius.xl,
        padding: theme.spacing.lg,
        paddingBottom: 40,
    },
    modalTitle: {
        ...theme.typography.h2,
        color: theme.colors.text,
        marginBottom: theme.spacing.lg,
    },
    inputLabel: {
        ...theme.typography.caption,
        fontWeight: '600',
        color: theme.colors.text,
        marginBottom: 8,
    },
    input: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.md,
        padding: theme.spacing.md,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.typography.body,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    optionRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: theme.spacing.lg,
    },
    optionBtn: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 25,
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    selectedOption: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    optionText: {
        ...theme.typography.caption,
        color: theme.colors.text,
        fontWeight: '600',
    },
    selectedOptionText: {
        color: theme.colors.white,
    },
    selectionRow: {
        flexDirection: 'row',
        marginBottom: theme.spacing.md,
    },
    smallBtn: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 20,
        backgroundColor: theme.colors.surface,
        marginRight: 8,
    },
    activeBtn: {
        backgroundColor: theme.colors.primary,
    },
    smallBtnText: {
        ...theme.typography.caption,
        color: theme.colors.text,
    },
    activeBtnText: {
        color: theme.colors.white,
        fontWeight: '600',
    },
    tagRow: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 4,
    },
    tag: {
        backgroundColor: theme.colors.surface,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    tagText: {
        fontSize: 12,
        color: theme.colors.textLight,
        fontWeight: '500',
    },
    modalFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: theme.spacing.lg,
    },
    cancelBtn: {
        flex: 1,
        padding: theme.spacing.md,
        alignItems: 'center',
    },
    saveBtn: {
        backgroundColor: theme.colors.primary,
        padding: 16,
        borderRadius: theme.borderRadius.md,
        alignItems: 'center',
        marginTop: 20,
    },
    cancelBtnText: {
        ...theme.typography.body,
        color: theme.colors.textLight,
    },
    saveBtnText: {
        ...theme.typography.body,
        color: theme.colors.white,
        fontWeight: '700',
    },
});

export default JournalScreen;

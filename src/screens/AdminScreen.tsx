import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    FlatList,
    Alert,
} from 'react-native';
import { Users, Star, MessageSquare, Trash2, ChevronRight, Send } from 'lucide-react-native';
import { theme } from '../theme';
import { useTheme } from '../context/ThemeContext';

const INITIAL_USERS = [
    { id: '1', name: 'MM1', lastSeen: '26.02.2025' },
    { id: '2', name: 'MM10', lastSeen: '25.02.2025' },
    { id: '3', name: 'MM11', lastSeen: '24.02.2025' },
];

const AdminScreen = () => {
    const { isDarkMode, fontSize } = useTheme();
    const [users, setUsers] = React.useState(INITIAL_USERS);

    const deleteUser = (id: string, name: string) => {
        Alert.alert(
            'Kullanıcıyı Sil',
            `${name} isimli kullanıcıyı silmek istediğinize emin misiniz?`,
            [
                { text: 'Vazgeç', style: 'cancel' },
                {
                    text: 'Sil',
                    style: 'destructive',
                    onPress: () => {
                        setUsers(prevUsers => prevUsers.filter(u => u.id !== id));
                        Alert.alert('Başarılı', 'Kullanıcı silindi.');
                    }
                },
            ]
        );
    };

    const viewDetails = (name: string) => {
        Alert.alert('Kullanıcı Detayı', `${name} kullanıcısının tüm geçmiş verileri ve analizleri açılıyor...`);
    };
    const containerStyle = [
        styles.container,
        isDarkMode && { backgroundColor: '#121212' }
    ];

    const textStyle = (baseStyle: any) => [
        baseStyle,
        isDarkMode && { color: '#FFFFFF' },
        { fontSize: (baseStyle.fontSize || 16) + (fontSize - 16) }
    ];

    const cardStyle = (baseStyle: any) => [
        baseStyle,
        isDarkMode && { backgroundColor: '#1E1E1E', borderColor: '#333' }
    ];

    return (
        <ScrollView style={containerStyle} contentContainerStyle={styles.contentContainer}>
            <View style={styles.header}>
                <Text style={textStyle(styles.title)}>Yönetici Paneli</Text>
                <View style={[styles.badge, isDarkMode && { backgroundColor: '#333' }]}>
                    <Text style={[styles.badgeText, isDarkMode && { color: '#AAA' }]}>Admin</Text>
                </View>
            </View>

            <View style={styles.statsRow}>
                <View style={[cardStyle(styles.statBox), theme.shadows.soft]}>
                    <Users color={theme.colors.primary} size={24} />
                    <Text style={textStyle(styles.statVal)}>128</Text>
                    <Text style={[styles.statLbl, isDarkMode && { color: '#888' }]}>Toplam Üye</Text>
                </View>
                <View style={[cardStyle(styles.statBox), theme.shadows.soft]}>
                    <Star color={theme.colors.warning} size={24} />
                    <Text style={textStyle(styles.statVal)}>4.8</Text>
                    <Text style={[styles.statLbl, isDarkMode && { color: '#888' }]}>Ort. Puan</Text>
                </View>
            </View>

            {/* User List */}
            <Text style={textStyle(styles.sectionTitle)}>Kullanıcı Yönetimi ({users.length})</Text>
            {users.map((user) => (
                <View key={user.id} style={[cardStyle(styles.userCard), theme.shadows.soft]}>
                    <View style={styles.userInfo}>
                        <Text style={textStyle(styles.userName)}>{user.name}</Text>
                        <Text style={[styles.userSeen, isDarkMode && { color: '#888' }]}>Son Giriş: {user.lastSeen}</Text>
                    </View>
                    <View style={styles.actionRow}>
                        <TouchableOpacity
                            style={[styles.actionBtn, isDarkMode && { backgroundColor: '#333' }]}
                            onPress={() => viewDetails(user.name)}
                        >
                            <ChevronRight color={isDarkMode ? '#AAA' : theme.colors.textLight} size={20} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.actionBtn, styles.deleteBtn, isDarkMode && { backgroundColor: '#322' }]}
                            onPress={() => deleteUser(user.id, user.name)}
                        >
                            <Trash2 color={theme.colors.error} size={18} />
                        </TouchableOpacity>
                    </View>
                </View>
            ))}
            {users.length === 0 && (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>Görüntülenecek kullanıcı kalmadı.</Text>
                </View>
            )}

            {/* Help Messages */}
            <View style={styles.header}>
                <Text style={textStyle(styles.title)}>Yardım Mesajları</Text>
                <View style={[styles.countBadge, isDarkMode && { backgroundColor: '#333' }]}>
                    <Text style={[styles.countText, isDarkMode && { color: '#AAA' }]}>2 Yeni</Text>
                </View>
            </View>

            <View style={[cardStyle(styles.messageCard), theme.shadows.soft]}>
                <View style={styles.messageHeader}>
                    <View style={styles.messageUser}>
                        <MessageSquare color={theme.colors.secondary} size={18} />
                        <Text style={textStyle(styles.messageUserName)}>Ayşe Yılmaz</Text>
                    </View>
                    <Text style={[styles.messageDate, isDarkMode && { color: '#666' }]}>14:30</Text>
                </View>
                <Text style={[styles.messageText, isDarkMode && { color: '#AAA' }]}>İlaç hatırlatıcı ayarlarını nasıl güncelleyebilirim?</Text>
                <TouchableOpacity
                    style={styles.replyBtn}
                    onPress={() => Alert.alert('Yanıtla', 'Ayşe Yılmaz\'a yanıt gönderme ekranı açılıyor...')}
                >
                    <Text style={styles.replyText}>Yanıtla</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    contentContainer: {
        padding: theme.spacing.lg,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: theme.spacing.xl,
        marginBottom: theme.spacing.lg,
    },
    title: {
        ...theme.typography.h2,
        color: theme.colors.text,
    },
    badge: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    badgeText: {
        ...theme.typography.caption,
        color: theme.colors.white,
        fontWeight: '700',
    },
    countBadge: {
        backgroundColor: theme.colors.secondary,
        paddingHorizontal: 10,
        paddingVertical: 2,
        borderRadius: 10,
    },
    countText: {
        ...theme.typography.caption,
        color: theme.colors.white,
        fontWeight: '700',
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.xl,
    },
    statBox: {
        flex: 0.48,
        backgroundColor: theme.colors.white,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.lg,
        alignItems: 'center',
    },
    statVal: {
        ...theme.typography.h2,
        marginTop: 8,
        color: theme.colors.text,
    },
    statLbl: {
        ...theme.typography.caption,
        color: theme.colors.textLight,
    },
    sectionTitle: {
        ...theme.typography.h3,
        marginBottom: theme.spacing.md,
        color: theme.colors.text,
    },
    userCard: {
        backgroundColor: theme.colors.white,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.lg,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.sm,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        ...theme.typography.body,
        fontWeight: '700',
        color: theme.colors.text,
    },
    userSeen: {
        ...theme.typography.caption,
        color: theme.colors.textLight,
    },
    actionRow: {
        flexDirection: 'row',
    },
    actionBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: theme.colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    deleteBtn: {
        backgroundColor: 'rgba(248, 113, 113, 0.1)',
    },
    messageCard: {
        backgroundColor: theme.colors.white,
        padding: theme.spacing.md,
        borderRadius: theme.borderRadius.lg,
        marginBottom: 20,
    },
    messageHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    messageUser: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    messageUserName: {
        ...theme.typography.body,
        fontWeight: '700',
        color: theme.colors.text,
    },
    messageDate: {
        ...theme.typography.caption,
        color: theme.colors.textLight,
    },
    messageText: {
        ...theme.typography.body,
        color: theme.colors.text,
        lineHeight: 22,
    },
    replyBtn: {
        marginTop: theme.spacing.md,
        backgroundColor: theme.colors.primary,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
        alignSelf: 'flex-start',
    },
    replyText: {
        ...theme.typography.caption,
        color: theme.colors.white,
        fontWeight: '700',
    },
    emptyState: {
        padding: 40,
        alignItems: 'center',
    },
    emptyText: {
        ...theme.typography.body,
        color: theme.colors.textLight,
        fontStyle: 'italic',
    },
});

export default AdminScreen;

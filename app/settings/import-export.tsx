import CustomText from '@/components/CustomText'
import { useSQLiteContext } from 'expo-sqlite'
import {
    View,
    ScrollView,
    StyleSheet,
    ViewStyle,
    useColorScheme,
    TextStyle,
} from 'react-native'
import { colorType, darkColors, lightColors } from '@/theme/colors'
import CustomButton from '@/components/CustomButton'
import { useState } from 'react'
import { useAlert } from '@/context/AlertContext'
import CustomModal from '@/components/CustomModal'
import Loading from '@/components/Loading'
import { useTranslation } from '@/localization/useTranslation'
import { useRouter } from 'expo-router'
import { useImport } from '@/lib/hooks/use-import'
import { useExport } from '@/lib/hooks/use-export'

export default function ImportExport() {
    const { t } = useTranslation()
    const colorScheme = useColorScheme()
    const colors = colorScheme === 'light' ? lightColors : darkColors
    const styles = themedStyles(colors)

    const [exportModal, setExportModal] = useState(false)
    const [importModal, setImportModal] = useState(false)
    const { showAlert } = useAlert()
    const router = useRouter()
    const db = useSQLiteContext()
    const {
        loading: importLoading,
        pickFile,
        importBackup,
        importFile,
    } = useImport({
        t,
        showAlert,
        router,
        db,
    })
    const {
        loading: exportLoading,
        exportDirectory,
        pickDirectory,
        exportBackup,
    } = useExport({
        t,
        showAlert,
        db,
    })

    if (importLoading || exportLoading) {
        return <Loading />
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.card}>
                    <CustomText style={styles.header}>
                        {t('importExport.importTitle')}
                    </CustomText>
                    <View style={styles.divider} />
                    <View style={styles.field}>
                        <CustomText style={styles.fileName}>
                            {importFile ? importFile.name : '—'}
                        </CustomText>
                        <CustomButton
                            text={t('importExport.pickFile')}
                            size={14}
                            onPress={async () => {
                                await pickFile()
                            }}
                        />
                    </View>
                    <CustomButton
                        text={t('importExport.importButton')}
                        size={18}
                        disabled={!importFile}
                        onPress={() => setImportModal(true)}
                    />
                </View>

                <View style={styles.card}>
                    <CustomText style={styles.header}>
                        {t('importExport.exportTitle')}
                    </CustomText>
                    <View style={styles.divider} />
                    <View style={styles.field}>
                        <CustomText style={styles.fileName}>
                            {exportDirectory ? exportDirectory.name : '—'}
                        </CustomText>
                        <CustomButton
                            text={t('importExport.pickDirectory')}
                            size={14}
                            onPress={async () => {
                                await pickDirectory()
                            }}
                        />
                    </View>
                    <CustomButton
                        text={t('importExport.exportButton')}
                        size={18}
                        disabled={!exportDirectory}
                        onPress={() => setExportModal(true)}
                    />
                </View>
            </ScrollView>

            <CustomModal
                dialog={t('importExport.exportDialog')}
                onConfirm={exportBackup}
                visible={exportModal}
                onClose={() => setExportModal(false)}
            />
            <CustomModal
                dialog={t('importExport.importDialog')}
                onConfirm={importBackup}
                visible={importModal}
                onClose={() => setImportModal(false)}
            />
        </View>
    )
}

function themedStyles(colors: colorType) {
    // Neutral translucent gray, so it works on both light and dark backgrounds
    const border = 'rgba(128, 128, 128, 0.3)'

    return StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.bg,
        } as ViewStyle,

        content: {
            flexGrow: 1,
            justifyContent: 'center',
            padding: 20,
            gap: 20,
        } as ViewStyle,

        card: {
            width: '100%',
            maxWidth: 480,
            alignSelf: 'center',
            alignItems: 'center',
            padding: 20,
            gap: 16,
            borderWidth: 1,
            borderColor: border,
            borderRadius: 16,
        } as ViewStyle,

        header: {
            fontSize: 20,
            fontWeight: '600',
            textAlign: 'center',
        } as TextStyle,

        divider: {
            alignSelf: 'stretch',
            height: StyleSheet.hairlineWidth,
            backgroundColor: border,
        } as ViewStyle,

        field: {
            alignSelf: 'stretch',
            alignItems: 'center',
            padding: 14,
            gap: 10,
            borderWidth: 1,
            borderStyle: 'dashed',
            borderColor: border,
            borderRadius: 12,
        } as ViewStyle,

        fileName: {
            fontSize: 13,
            opacity: 0.7,
            textAlign: 'center',
        } as TextStyle,
    })
}

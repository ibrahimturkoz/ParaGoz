import type {Dispatch} from 'react';
import {Alert} from 'react-native';
import type {Action} from './reducer';

// Geçmiş yalnız kullanıcı onaylarsa silinir.
export function gecmisTemizleOnayla(dispatch: Dispatch<Action>) {
  Alert.alert(
    'Geçmişi temizle',
    'Tüm geçmiş kayıtları silinecek. Emin misiniz?',
    [
      {text: 'Vazgeç', style: 'cancel'},
      {
        text: 'Sil',
        style: 'destructive',
        onPress: () => dispatch({type: 'GECMIS_TEMIZLE'}),
      },
    ],
    {cancelable: true},
  );
}

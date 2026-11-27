ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([116.729008, -1.282146, 117.022775, -1.013386]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_KotaBalikpapan_1 = new ol.format.GeoJSON();
var features_KotaBalikpapan_1 = format_KotaBalikpapan_1.readFeatures(json_KotaBalikpapan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_KotaBalikpapan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KotaBalikpapan_1.addFeatures(features_KotaBalikpapan_1);
var lyr_KotaBalikpapan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KotaBalikpapan_1, 
                style: style_KotaBalikpapan_1,
                popuplayertitle: 'Kota Balikpapan',
                interactive: false,
                title: '<img src="styles/legend/KotaBalikpapan_1.png" /> Kota Balikpapan'
            });
var format_EstimasiWaktu_2 = new ol.format.GeoJSON();
var features_EstimasiWaktu_2 = format_EstimasiWaktu_2.readFeatures(json_EstimasiWaktu_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_EstimasiWaktu_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EstimasiWaktu_2.addFeatures(features_EstimasiWaktu_2);
var lyr_EstimasiWaktu_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EstimasiWaktu_2, 
                style: style_EstimasiWaktu_2,
                popuplayertitle: 'Estimasi Waktu',
                interactive: false,
    title: 'Estimasi Waktu<br />\
    <img src="styles/legend/EstimasiWaktu_2_0.png" /> 5<br />\
    <img src="styles/legend/EstimasiWaktu_2_1.png" /> 10<br />\
    <img src="styles/legend/EstimasiWaktu_2_2.png" /> 15<br />' });
var format_EstimasiJarak_3 = new ol.format.GeoJSON();
var features_EstimasiJarak_3 = format_EstimasiJarak_3.readFeatures(json_EstimasiJarak_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_EstimasiJarak_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EstimasiJarak_3.addFeatures(features_EstimasiJarak_3);
var lyr_EstimasiJarak_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EstimasiJarak_3, 
                style: style_EstimasiJarak_3,
                popuplayertitle: 'Estimasi Jarak',
                interactive: false,
    title: 'Estimasi Jarak<br />\
    <img src="styles/legend/EstimasiJarak_3_0.png" /> 200<br />\
    <img src="styles/legend/EstimasiJarak_3_1.png" /> 500<br />\
    <img src="styles/legend/EstimasiJarak_3_2.png" /> 1000<br />' });
var format_JalurTercepat_4 = new ol.format.GeoJSON();
var features_JalurTercepat_4 = format_JalurTercepat_4.readFeatures(json_JalurTercepat_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_JalurTercepat_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalurTercepat_4.addFeatures(features_JalurTercepat_4);
var lyr_JalurTercepat_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalurTercepat_4, 
                style: style_JalurTercepat_4,
                popuplayertitle: 'Jalur Tercepat',
                interactive: true,
                title: '<img src="styles/legend/JalurTercepat_4.png" /> Jalur Tercepat'
            });
var format_ShelterEvakuasi_5 = new ol.format.GeoJSON();
var features_ShelterEvakuasi_5 = format_ShelterEvakuasi_5.readFeatures(json_ShelterEvakuasi_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ShelterEvakuasi_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ShelterEvakuasi_5.addFeatures(features_ShelterEvakuasi_5);
var lyr_ShelterEvakuasi_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ShelterEvakuasi_5, 
                style: style_ShelterEvakuasi_5,
                popuplayertitle: 'Shelter Evakuasi',
                interactive: true,
                title: '<img src="styles/legend/ShelterEvakuasi_5.png" /> Shelter Evakuasi'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_KotaBalikpapan_1.setVisible(true);lyr_EstimasiWaktu_2.setVisible(true);lyr_EstimasiJarak_3.setVisible(true);lyr_JalurTercepat_4.setVisible(true);lyr_ShelterEvakuasi_5.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_KotaBalikpapan_1,lyr_EstimasiWaktu_2,lyr_EstimasiJarak_3,lyr_JalurTercepat_4,lyr_ShelterEvakuasi_5];
lyr_KotaBalikpapan_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_EstimasiWaktu_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'CENTER_LON': 'CENTER_LON', 'CENTER_LAT': 'CENTER_LAT', 'AA_MINS': 'AA_MINS', 'AA_MODE': 'AA_MODE', 'TOTAL_POP': 'TOTAL_POP', });
lyr_EstimasiJarak_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'CENTER_LON': 'CENTER_LON', 'CENTER_LAT': 'CENTER_LAT', 'AA_METERS': 'AA_METERS', 'AA_MODE': 'AA_MODE', 'TOTAL_POP': 'TOTAL_POP', });
lyr_JalurTercepat_4.set('fieldAliases', {'DIST_KM': 'DIST_KM', 'DURATION_H': 'DURATION_H', 'PROFILE': 'PROFILE', 'PREF': 'PREF', 'OPTIONS': 'OPTIONS', 'OBJECTID': 'OBJECTID', });
lyr_ShelterEvakuasi_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'name': 'name', 'alamat': 'alamat', 'kecamatan': 'kecamatan', 'kelurahan': 'kelurahan', 'fngs_bngn': 'fngs_bngn', 'utm_x': 'utm_x', 'utm_y': 'utm_y', 'link': 'link', 'foto': 'foto', });
lyr_KotaBalikpapan_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_EstimasiWaktu_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'CENTER_LON': 'TextEdit', 'CENTER_LAT': 'TextEdit', 'AA_MINS': 'TextEdit', 'AA_MODE': 'TextEdit', 'TOTAL_POP': 'TextEdit', });
lyr_EstimasiJarak_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'CENTER_LON': 'TextEdit', 'CENTER_LAT': 'TextEdit', 'AA_METERS': 'TextEdit', 'AA_MODE': 'TextEdit', 'TOTAL_POP': 'TextEdit', });
lyr_JalurTercepat_4.set('fieldImages', {'DIST_KM': 'TextEdit', 'DURATION_H': 'TextEdit', 'PROFILE': 'TextEdit', 'PREF': 'TextEdit', 'OPTIONS': 'TextEdit', 'OBJECTID': 'TextEdit', });
lyr_ShelterEvakuasi_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'name': 'TextEdit', 'alamat': 'TextEdit', 'kecamatan': 'TextEdit', 'kelurahan': 'TextEdit', 'fngs_bngn': 'TextEdit', 'utm_x': 'TextEdit', 'utm_y': 'TextEdit', 'link': 'TextEdit', 'foto': 'ExternalResource', });
lyr_KotaBalikpapan_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_EstimasiWaktu_2.set('fieldLabels', {'OBJECTID': 'no label', 'CENTER_LON': 'no label', 'CENTER_LAT': 'no label', 'AA_MINS': 'no label', 'AA_MODE': 'no label', 'TOTAL_POP': 'no label', });
lyr_EstimasiJarak_3.set('fieldLabels', {'OBJECTID': 'no label', 'CENTER_LON': 'no label', 'CENTER_LAT': 'no label', 'AA_METERS': 'inline label - visible with data', 'AA_MODE': 'no label', 'TOTAL_POP': 'no label', });
lyr_JalurTercepat_4.set('fieldLabels', {'DIST_KM': 'no label', 'DURATION_H': 'no label', 'PROFILE': 'no label', 'PREF': 'no label', 'OPTIONS': 'no label', 'OBJECTID': 'no label', });
lyr_ShelterEvakuasi_5.set('fieldLabels', {'OBJECTID': 'no label', 'name': 'inline label - visible with data', 'alamat': 'inline label - visible with data', 'kecamatan': 'inline label - visible with data', 'kelurahan': 'inline label - visible with data', 'fngs_bngn': 'inline label - visible with data', 'utm_x': 'inline label - visible with data', 'utm_y': 'inline label - visible with data', 'link': 'inline label - visible with data', 'foto': 'inline label - visible with data', });
lyr_ShelterEvakuasi_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
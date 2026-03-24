import React, { useState, useContext } from "react";
import { StyleSheet, View, FlatList, Image } from "react-native";
import { useTheme } from "react-native-paper";
import { Card, FAB, Modal, Portal, Text, Button } from "react-native-paper";
import Form from "./Form";
import { ThemeContext } from "../App";

export default function Main({ navigation }) {
  const theme = useTheme();
  const { toggleTheme, isDark } = useContext(ThemeContext);
  const [news, setNews] = useState([
    {
      name: "Google",
      anons: "Google!!!",
      full: "Google is cool!",
      key: "1",
      img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAABX1BMVEX////qQzU0qFNChfT7vAUufPPg6P07gfSGrfc1f/T7uQCxyPowp1DqQTPqPzD/vQDpNyYnpUrpOirpNCP5zsvpMR4do0X5zcr8vwBDg/r++Pfz+vUqpUz97Ov98fDpKxXpOzfF5Mzzn5nyl5Hucmn2trH62tjxiYLsWU774d/rTUD1rqmhv/n0+P5ArV2n1bJguHbo9euc0am53sIzqkbT69n4w7/ykYvtYVfvdWzwgHn0qKPsUDH/+/D+78r80W395KjzhSD/+OP8zVf93ZP94qL8x0j+5rTE1/v80Gj814hNqkt0wIeBq/dRjvVNsmj4t3Hvbyj3pBPygSH8xTTwcyb0jxz4qBDtXC3xf0donfbW5PzH2PuRuVvduRe2tCiCrz2UsDhjrEXStxyrszDIyW5imPY8j8Y6mZ+LyZo3oHs/jtE8lq85nYw2pGdBieE/i9o9k7s5nJQ2o29dpb2Lsm4PAAALPklEQVR4nO2c63vayBXGhQx2TCQhCaQlgPECxuYSczU2NpukdXa7aUpCm253e0kv2916y3Yvvf3/TyVhZIQ00sxIMyMo7wc/efwB6edz5rznzAzhuJ122mmnnXbaaadIVCiXm7nL+qRardZqxo/JpH6Zax6VC6xfLAKVm5fVs5OGqGlaVpZldSHjX1njN2rj5KZWPz3aVNDyaftsnDDAVEkSE14SRcmg1aTGde2DJuvXRVQhVz1pmWzeaGugkqQamDeXG0PZbJ+0IOFWMdWs1LjKsX75YDUnDVVGpHNQ3nzAGsFPR+3WMS6eTalpZ6esQbxVuLw28MLQLSFVrTUps8Zx6WjS0qLAu4eU5ZgF8vRMkkMlp5tR1U7isyJz17IaLZ8lKTu+ZI1m6fQkS4IvNozN65DFM5CR7Xosn2mk4mczatdH7AAnxPlMqcdVRny5RpYCX8L0jhaLsmokaHT+FyRJO6PeAly2ZGp8pmiHsXCTpRfAhST5iuKknGuplPkS1mqkNkDWKK7AVUnZOhW+8phSCXVL1G4oAOYSbAK4kDwmbv/1SEZAfEkJwhsdVxqrDLURVZKLsXCdZcyXMBfjhBhgucHAJNwStRohwKMW2yVoSzwmM1E1mRbRFYnHZIrNqRQXwOy2A6rbDiiRAWyKsQEkM0QdxabIEErRcmxsglCR4caxMHpyNsFd092vAErUCAHWYtCLmhJlQoB15tPEQqSKDHdKY88XQqRsgitEVkbN+wjmNRN5cekE9ZhfJbWZeBJFGRVVWTsWx9dX1Um7XW+3J9Wrm3FL07LQnMTWIDfRwtNlj1tn7Zx7y7pwWq+NNQ1mV4RYFeVOQ1YZA088u/Tdj89VG9mg8zliPsgVGmEWoZGbrRrMqHpUH6t+9YxYJ8NxVyGsXpSlG/gXa9ZawGMCYjZhJBD+5QMx26qibWwW6mNvRlLjEhcmRw2+NsZh2KXXZjoxHzRUw81RVWxjnhLVXUd2BFOUa2LmqHR8hX+YWagdOxKHYJExRiasHBWzjXBHYM3Vo3NyNsGZDTdWAOXw+9FVu+KQM3pTOJdkRHkcxRnm8vyVXKtmqopRZsTsVTQPL5+YIynJImM8A+MQNMpDoZomkrQJQ1foI4XUivIwoX1MbFyy1EQfe9VGtIezl2Qvl/wSOYTyeKO+NHGbT3/0IRrgCet3RtOLdD7/KxRE+Zr1K6PpNmko/zk8oLphEeRepy3Ed7CZKm3WGuS4Z8mF8mm4TJVa8fvmgL8+SSeXjL+GQBTVjfm60lKfJW3l3wX7osb+rjminqeTK4iBtpFldUMZXy9WCZP5/G98ETeujBp1xgEYZBtiguE9ekz9ZJ0wmf8CmKmivHGL0FFnHhYjyDZUGtc9I9atK4QW4089EUVp83J0xQydiO8SHozZNuvXxZBHkt5n6m9diFKL9dtiyDtJLcSkyzZIbvUR06dAQrdtSJtnhYZe+hCu24YWr6+xwumZD19yzTakDZt6F3ruF0KL8cE2iO5HE9PHQYQPtiGNWb8sll4GAT7YRnYD+7XAZXiPaNmGuHGDvSWwGzoZP/8woUZ0REFZgJbNjfjFR/ImWsX68OuHmP4d63fF088gAZPJ9Gvsh5zvE9Y5+NnP8vCEz7EJH6cI6/fgZ0MWGkvYgNzjwz3CAj/br+1eC+HPY0yYAj/7NTzhp3Em3Ac+G7qUJtO3MSY8fAV8NkTPthQ+IAXCx6BHPwPtYLhD+DLOhAePgITQZpH+JNaEQLtw7XaDCUMUGgqEd6BHw9thmEJDwQ+Bhhg44D8QhgCkQQjq29wnFiDl4014ACKEnZ2Syc9iTgiy/OBNmmWShujZaBAe/iE0If7oRIfwPeDR0G1p+uOtJwxj+DQIQY3pjnBzCEGt947w/4kw7rUURLg9fhieMO49DYhwa/pSoFvAbybGfLYAEm7NfAjs2rZmxgcSbss+DXh62pa9NvAEvC37peBdjG3Z8wbvRG3LuYXP8dqWnD0dvAU+e0vOD8G7+ttyBgw+maF1js/udI3SXQyWJ6TwxTST/CM+YeoAS9CEKVBLw8HPT5k//aI0wiV8/+YRjt7AE/o8HLLUZP4s8MoclxBT5/DJ7fMpUHcTM8m/8DwvdIrU4Cy9giX0MQsOqm8zMpQ3pVdosS30CHYhHjz1+5jgrRozQy0JPVpsC93BEvqV0uAxP5P8kl9Kx641ONpPQQL6XRjiAhdiJv9XG5AvTWnRmUJwUf8P8v2+ReYrgV8R1SDewfL5Fxr/5jvzNe8QzSDCJ+mhb6Hxc8SFSfCMgvgUuqVJgbahlgLtZCxNYlXCjAqdKfie7dDnirAlQONmm4QziEMqeAh2v7cXsAwBaZrJfOnBZwSRp9TYvIWOYdAy5DzT1GESDil0ig1CCP0Gi3u5b0ZlvnIvQRuRSu8GbRV7e2+DlqHHznfma68luMxTGg04gtsfvIH4POcY7GESDlEwxXP4CO6lfJvSezl6Uy+TcErvkiaEnipMBScp56g1a32aNyJh33+PsK8T1LLdy641IJNYW4p8nyTgObxTBE1OtpYDBtgknCrNSFabNyg5Cpeky919P5NYQyQ4DD+Fbrn3ICupqdtAk1gTOeN/hQIIPvx16UU6k/E3CUqI+2i7x+AjmXXdBpvEmnQiiPtIfDA9qa2/ldAAyUQRETB4cFrRSEEl5JVe1BUVFRC6zliaIgfRMI1offE9ImDAJtu6+joyIS8IUQ4ajxHOYhaC62dszdHzlBeUQWSAj5DP4AI3aNZUxCA0F2M0mbp/h37ICPw+F0hdjDw1FqMQxdbNqyeoGYoeQkMz+J5mVXroMPZ7+jdPUAEhpwqHRlhBNMKoh1uNA6XEX/wdtc7AN2wrwik2lpQOfqoOO9ZTL75FGZrwQmgUmw5enhpFVZ9hMRaHM11Y/pX+gZKpB8FbbF6q4AbRYuyi9jjFrs1nfoLwHTyizxUaf2HnqfmGSmeOsr8xmvKKM2cuvt+DzlSEjtQh/Dy1GEvKrAtXWEfzjuLuE5UffoQLo98doaAnY9ZTG1LRO4OASPaHU0FRPP+UwgWcbSCb/YoGIREtSL03GHrGsl/pTgXdI3q2oGwDreVeVw99yPCiNDBn0/mgOxxWKpXhsDsYzHsz45d+dAvEb38MQkQZfD0Ubik6MEslxZRu/VRKAtwHB9oG+D8YgBTGMBytBOU73ygC761Daxh6KYbVxfc+DU4Kv47aCuOK0cjHNg6Rti5A6jFHFJR/ARAhzgthNIuioIbTxb+9G5zQi3Ch6ApqCMT/eNgG5EkMhPo8e0Sl42pwUuGc0IkI6V4kJVys2UY0VWapUQwQ12zjEGvqjTmi8sM/7UwN3cu4EUsxQBSEpW0cROQTDsQYlBvTNqxpgwSgUW467H3Rso0nhAANX5wx724MlfhvUndkALk4NHC8aRv/JQZotOHMJw0SR5UOdb23VChKJ/11nRHPtt6EPDSAUZHlYhTo3Pec66wyVYn4KB2oSodJGAUyl1o8VZwyCGM0x6/QGlIPY/izV0RRDmNJIH5V160RvSZOoB7Aew10Ot6o0F2BqyrOKTCWiHcxvhpNA09XQvIpUzYJusLYI8ho8FH9ripAxOIYEz5To7kQ+cwhKKU56/xcVX/QibTolPTZIE58lipTPaJACoo+pfx9f0j1u7PwkAYe+mUciuoPZoqCvXsslBToKyoM1e/2OhiUJl1n6n1rI34qjga9jq7AbpMbcLowmw5HMU5ODxVH3XmPN2+UAMMpCGbgTLh5pb9ZdLaK/cpgPp0ZoPe3TGyZv+Fnvflg2N9UuBUVi8X+yLooNBjMzR+D7rAy6hc3n2ynnXbaaaeddoqJ/gdx1snj1UmcRgAAAABJRU5ErkJggg==",
    },
    {
      name: "Apple",
      anons: "Apple!!!",
      full: "Apple is cool!",
      key: "2",
      img: "data:image/png;base64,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",
    },
    {
      name: "Facebook",
      anons: "Facebook!!!",
      full: "Facebook is cool!",
      key: "3",
      img: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOAAAADhCAMAAADmr0l2AAAAllBMVEUIZv////8AXP8AZP8AWf+7zf8ib/8AVv8AYv+6y/8AX//l7P8AWv8AXv9Jgv8AVf/Y4//v9P/4+/9Yi/9qlv/N2//z9/+owP9Cf//C0/9ym//d5/+LrP+Usv8Ua/9gkP+Bpf+wxv/U4P9Qhv87e/8sdP+Ztv/B0v/o7/+qwf/J2P+XtP8Ybf93nv9lk/82eP+Hqf8ATv/BYHugAAALkklEQVR4nN3d63rqrBIAYIRUKKLWU9V6irXa1rZL9/3f3I5abaLEADOEPN/8WoenxrcknDIAqfmO7sfrw+cs7vdau/p8Tsh8Xt+1ev14Nnx4bXS9X554/OznwWe8IipStCmFEIwwcozkD8lfZZMm/0VW8XDw7PFLeAJ2B5t/c66oFKQgEqji88Vm4KkwfQC30xFXzUJahpko36ZbD0hs4MdwFanictOXpYpWwwbyF0IFTmZrbldytyXJ67MJ5nfCA3581blkEN0pmIy+vz7QvhYW8HHEmwi6s5GPlkhfDAXYiJsUdGfehqA0RnkcEYDbFZe4umMkxbjaVgD4uI6QC+8vRFR/DAxczhXak6cLpubLgMAl8cs7EikBEQHAcd0/7xjq+z0AcDKKyuElwaLRU8nA7gv3VrXoQrRfHPupbsBP6qNhuBuSfpYGbLypsnmHUG8uLb8DcFbu3fkXgs9KADbWNAzvEHRtXYi2wGGo4juF4BuvwO4qyNOXDrWyq06tgK8iaPGdQohXX8BNOzTuFG2b29QCuAh+e55D9TwAO/XS2/b8kPUONvAVe8gOC0FNH0RD4CMPTboObjgUNgNuKudLhGZVjREwjkJrdBHFWMCXylSf2VAvOMBFwM7n/aALDGB1fYmwuEEsBPYq7DMRFgH/VdqXCP/BgC8V9yXCgprmPnBf0fozHWrvDtxUsv27juhui38P+FCR4VFRtB/cgE8V7J/pg9+ZFs4HdkobPhyTSn7jmG5iHSJ/9JQPXHsHMiGpiiJVb/X6P3Ec7/dx/LJq1ZWK1CEDxfwLiLU98J/X8S0TTdWuL2bLwYduDqnzNP6c9UfimGljUqIytznMAw49VqBMKtozyvx5flruW02TrxIN7YAeKxgZ1WdW82K1iUlrnFfR5ACJp1djQrGpfRqMyW+b5Um0/7rw8wAK3nJ6lWl0O0n92EkLXHp5AAXvOb7GNHteoqUpsOPl3a3a2T151kAW6VpDHfDNQwsoqPb3iwkk4s0MOPQwhFA9SKakaZWuNG3FLbDj4QFs57VSuECiuUlvgSv0G1RI56fPEihWxcAH9AIUc+MXCVAgiW5GTjdA/PKrgxOVLbpVogi4b2L75vBEbAtg83oC4wrYwO6DMoawZsDmS/GrZOErYA/7Do0wErBtgOJqpjQLHGAXIL83XeIFSHi2ys4Csfsw8gfDZwe86s9kgGPkJoLNUXx2QBKNc4Fr5E42H4QAsswETRr4jtwJlX0cnyWQROlBZxqIXYAKa1WZJTBThCngFvkJlFMkny2QRKnlCCngCLcKZQrLZw0UIx0QeyINrwCtgekptj9gH7kN5NAxBAAo/qq3C7CDXICi6NWrT2Bq5HsBfiEPIyKkNtAN2Py6AeLyksDzOQD/Ln/+wxi7kcerYpyA6txfOwMXyFVM5LxUBQcozvPcv8Bn7LfVN1MHJQNJu5sBfiKniwiccRIAeF4o8wtE7sUQ6jjQbYyH+59Fa/SWxGjU6i1efuKvpUsFf+7NnIAf2CN57WuCItxmRSN13BUiHVK6NWC/kzMn4BB7Ls1+pPu5402X/IPcaA5TQOw7VNiOBJeCYr/R+r1Hj8Bn7Nnspt27iG7LxwvJ6PkCfMROuVNW/bQG85KxQh8vwH/YF7AaSXzgbaGQidNzcgSiX8GqmZ/7yjiSZ+AT9hOgfdWaFy/eMo6O3cUDcIP+wsWiEn3yl9LY3PwC0V9ISIulqC1/KXHH1xQHIPo7eYsF0xOfOZv0BJygN0LUPN0n9pnzd3i1RfBHEkkzaD4YxL50Jg53UgJ8QX8KzF8K4t896TgM2gj+jP25k2QSQ6/LFg5z+KTWxf8lcuM7FP/uyUR0AKI38zbAnd8dTZKmnuD3tAmTxkDPif1Jf5vUph4qalPfs2egnCZA7AlDYjGeb3heWiMWCbCO/xgYAwee10axegLEr6iTjzUM7Pn0m6A14iF70hz47nv1XtQhT/i/RHPgg2+geiLjkLeodyAdE6dp4/tRJeCSbPCbwQoB5Ybs/9vAPfHQ3a0QULwQDx2ZKgEXZIXfkakQkK3I238b+EbWHj61OsCE943/oVUCfpM5/odWCQjkMaoLZTzgfWxrPyAbOFI33+79URfGGQiNpfbnM/FeDwcULVMJJICdZchNWgoQNq0xJ9+AdrAUIKgiYt+gdrAU4Aw0GliDejKlAEFvL9mIQBZ8lgIEdSVFDzSaKAMImxsW/8hPxYGwqVPxQyAz92UAYWl0cgqakykDCLnDjnMyS0AzUwYQ9oKNLsm24kDYxLvaEqPdaMIBgS/x1YRAUilLAAJHjNEzgWTilQCEvZ5lskYgSRYlAGFpZmyXAAHJoiUAIbxjViCB9Nb9A4Fr4uQsAQIeY/9A4Dtu+pAAARWxfyBwvUPUOKRyuf+S/AOBr4bUMVfNfX8H/0BYHt0htZpAUjb9A2H9GBkfge7dbe9AYEftsHKCQOblvAOBeXRJHXPM2a7uMwjMozss3zgAnfsy3oGwLdCOK90PQOe0W+9AWCNBh79A50fZNxDYUTs8gqe1S66f4Bu4BaaZ1c5A14kd30DYmqPTQukj0HUrIN9AWEdNvV+A3YoCYR011b0AXcfN7K3T0Iap4Fn/4+cANfO/O8idgK69NRbpgjNT4OP/tB/wG8Cx4DIFxF0cUo0si6ibAuIuIawE8LzHIfFwpUoAz5tNnFNaMO/RSgDPe4KdgZhpo1UAXrZDOQNfEYuwCsDovAnnJesKcQFMBYB/u/9dgIhLFSsApJfNNC7ALt7Z6+GBjF4u8ZcYiLceOjxQ/h1N+Af8QNuSIDyw/bdVcyq1Ey3/PjhQpM7WSAHRtqcMDkyf/5JOzsXaxj80MLOlfxr4ilSEoYGZnbYz6dVIRRgYmD2TIQNEegoDA7MnMGUT5HGGhWGBV5vdZ4ENlLYwLLCdnRG6WuLwg9GdCQq83l7/CojSIw0JZPTq/I7rRSoYg4qQQHq9J9/NKhyEcWFA4O2lb4AIrX1AIL85AOl2HRV8I7dwQHl76rBmoRi4LQwH1Gw5qAG+Q2/SYECu2e5Mt9QPer5pKKD2pFMdsAu8SUMBte98tIs1B7AeWyBgW7trq341agy6cBgg1Z9qnrPcdgda8hUCKHb6S+QAO6BViSGANGfX3bwF01vAYxgC2B7nXCJ3RfjU/QVyAKDK3bI1f8l7z7k1LB8oe7mXuLOm3/m89tKBd05rvwfsSMeRU9lAJu9s631vV4YJdxOWDGT83n6td7edGLt1u0sG8rwKtBhYWzo1FuUC28u7lyjYOGTjUoalAvnm/iWKdkaZOSQnlAmMivYsL9z6ZWovLBEYFR7vVLy3jb2wPGCxzwBYm9k+h6UBucGe+ia7E9nWNGUBi+oXY2DSWli1+OUAWUH7YAOsbSMbYSlAlj7oEwysTYRFz7sMoJCG++mb7hDWqZuPnkoAyrrpsTnm5yD2jEfA/oEqf/znDjRvLrwDucXpjTYnWW6p2YPoGSioWfViD6x1dkZfyC+Q7qxOxrM8i3Rvcpt6BXL9/C4WsDZgxbWpR6Bktqff2p8m2y8sRH9Abn96scNxuWNRUIi+gFLcnZzQh9N5wD/3Z6P8ABl3OjjV7cDj1/W9Vt8LUK1v8guMwvVE52Ez/z71AJQ3+S+m4XxkdTfmec0+OlDwuFv8YfoAnMn9sWjrichA0V58FH9UXoAOHZ/0tKWIChR8ZXzQmC6Ap6o/6YiIQMF7wFPDwcfGT/r8urpBA8p2H1R6hwADky74VGaHGThAQZtThwOnrwMBmMTyLV2MGEDJd0uUr4YDTO7UWCqBBRSqGYPvzd/AAiYx7kcnIwwoaNQ3P2KzMBCBSbz3pZLMHciSH+87HmWfE7jAJAbTNTf+0DSQSRqt97bDvcJABybRMS6DM1BIxes/DwiV5k34AJrHgxKSKk4WX2PjY0MtIyzwkSz2y4Ev2zHCAkuI/wO5E8JevI2auAAAAABJRU5ErkJggg==",
    },
  ]);

  const [modalWindow, setModalWindow] = useState(false);

  const addArticle = (article) => {
    setNews((list) => {
      article.key = Math.random().toString(36);
      return [article, ...list];
    });
    setModalWindow(false);
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 16,
        paddingTop: 80,
        backgroundColor: theme.colors.background,
      }}
    >
      <Portal>
        <Modal
          visible={modalWindow}
          onDismiss={() => setModalWindow(false)}
          contentContainerStyle={{
            backgroundColor: theme.colors.surface,
            padding: 20,
            margin: 20,
            borderRadius: 8,
          }}
        >
          <View style={styles.modalContent}>
            <Text style={styles.title}>Форма добавления статей</Text>
            <Form addArticle={addArticle} />
            <Button
              mode="contained"
              onPress={() => setModalWindow(false)}
              style={styles.closeButton}
            >
              Закрыть
            </Button>
          </View>
        </Modal>
      </Portal>
      <FAB
        icon="brightness-6"
        style={{
          position: "absolute",
          margin: 16,
          left: 0,
          bottom: 0,
          zIndex: 1,
        }}
        onPress={toggleTheme}
      />
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => setModalWindow(true)}
      />
      <Text
        style={[
          {
            fontSize: 20,
            color: theme.colors.onBackground,
            fontFamily: "mt-bold",
            textAlign: "center",
          },
          styles.header,
        ]}
      >
        Главная страница
      </Text>
      <FlatList
        data={news}
        renderItem={({ item }) => (
          <Card
            style={styles.card}
            onPress={() => navigation.navigate("FullInfo", item)}
          >
            <Card.Cover source={{ uri: item.img }} resizeMode="contain" />
            <Card.Title title={item.name} subtitle={item.anons} />
          </Card>
        )}
        keyExtractor={(item) => item.key}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  modalContainer: {
    backgroundColor: "#1e1e1e",
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  modalContent: {
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    marginBottom: 16,
    textAlign: "center",
  },
  closeButton: {
    marginTop: 16,
  },
});
